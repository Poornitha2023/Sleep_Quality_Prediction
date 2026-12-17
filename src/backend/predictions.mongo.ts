import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireAuth } from "@/integrations/auth-middleware";

const PredictInput = z.object({
  steps: z.number().min(0).max(50000),
  active_minutes: z.number().min(0).max(600),
  heart_rate: z.number().min(30).max(220),
  time_in_bed: z.number().min(0).max(24),
});

export const predictAndSave = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator((input: unknown) => PredictInput.parse(input))
  .handler(async ({ data, context }) => {
    const stepScore = Math.min(1, data.steps / 10000);
    const activeScore = Math.min(1, data.active_minutes / 60);
    const hrScore = Math.max(0, 1 - Math.abs(data.heart_rate - 65) / 30);
    const composite = stepScore * 0.45 + activeScore * 0.35 + hrScore * 0.2;

    const efficiency = +Math.min(95, 60 + composite * 35).toFixed(1);
    const hours = +Math.min(9, data.time_in_bed * (efficiency / 100)).toFixed(2);
    const quality = efficiency > 80 ? "GOOD SLEEP" : "POOR SLEEP";

    const { getPredictionsCollection } = await import("@/integrations/mongo.server");
    const collection = await getPredictionsCollection();

    const tenMinutesAgo = new Date(Date.now() - 1000 * 60 * 10).toISOString();
    const existing = await collection.findOne({
      user_id: context.userId,
      steps: data.steps,
      active_minutes: data.active_minutes,
      heart_rate: data.heart_rate,
      time_in_bed: data.time_in_bed,
      predicted_hours: hours,
      sleep_efficiency: efficiency,
      quality,
      created_at: { $gte: tenMinutesAgo },
    });

    if (existing) {
      return {
        id: existing._id.toString(),
        predicted_hours: existing.predicted_hours,
        sleep_efficiency: existing.sleep_efficiency,
        quality: existing.quality,
        likes: existing.likes || 0,
        liked: Array.isArray(existing.liked_by) ? existing.liked_by.includes(context.userId) : false,
      };
    }

    const result = await collection.insertOne({
      user_id: context.userId,
      steps: data.steps,
      active_minutes: data.active_minutes,
      heart_rate: data.heart_rate,
      time_in_bed: data.time_in_bed,
      predicted_hours: hours,
      sleep_efficiency: efficiency,
      quality,
      likes: 0,
      liked_by: [],
      created_at: new Date().toISOString(),
    });

    if (!result.acknowledged) {
      throw new Error("Failed to save prediction.");
    }

    return {
      id: result.insertedId.toString(),
      predicted_hours: hours,
      sleep_efficiency: efficiency,
      quality,
      likes: 0,
      liked: false,
    };
  });

export const listMyPredictions = createServerFn({ method: "GET" })
  .middleware([requireAuth])
  .handler(async ({ context }) => {
    const { getPredictionsCollection } = await import("@/integrations/mongo.server");
    const collection = await getPredictionsCollection();
    const rows = await collection
      .find({ user_id: context.userId })
      .sort({ created_at: -1 })
      .limit(50)
      .toArray();

    return rows.map((row) => ({
      ...row,
      id: row._id.toString(),
      created_at: row.created_at,
      likes: row.likes || 0,
      liked: Array.isArray(row.liked_by) ? row.liked_by.includes(context.userId) : false,
    }));
  });

export const deletePrediction = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator((input: unknown) => z.object({ id: z.string().min(1) }).parse(input))
  .handler(async ({ data }) => {
    const { getPredictionsCollection, ObjectId } = await import("@/integrations/mongo.server");
    const collection = await getPredictionsCollection();
    const result = await collection.deleteOne({ _id: new ObjectId(data.id) });
    if (result.deletedCount !== 1) {
      throw new Error("Prediction not found or could not be deleted.");
    }
    return { ok: true };
  });

export const toggleLikePrediction = createServerFn({ method: "POST" })
  .middleware([requireAuth])
  .validator((input: unknown) => z.object({ id: z.string().min(1) }).parse(input))
  .handler(async ({ data, context }) => {
    const { getPredictionsCollection, ObjectId } = await import("@/integrations/mongo.server");
    const collection = await getPredictionsCollection();

    const existing = await collection.findOne({ _id: new ObjectId(data.id) });
    if (!existing) throw new Error("Prediction not found");

    const userId = context.userId;
    const hasLiked = Array.isArray(existing.liked_by) && existing.liked_by.includes(userId);

    if (hasLiked) {
      // Unlike
      const res = await collection.findOneAndUpdate(
        { _id: new ObjectId(data.id) },
        { $pull: { liked_by: userId }, $inc: { likes: -1 } },
        { returnDocument: "after" }
      );
      const doc = res.value;
      return { id: data.id, likes: doc?.likes || 0, liked: false };
    } else {
      // Like
      const res = await collection.findOneAndUpdate(
        { _id: new ObjectId(data.id) },
        { $addToSet: { liked_by: userId }, $inc: { likes: 1 } },
        { returnDocument: "after" }
      );
      const doc = res.value;
      return { id: data.id, likes: doc?.likes || 0, liked: true };
    }
  });
