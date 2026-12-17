import { c as createServerRpc } from "./createServerRpc-BzSKeECc.js";
import { a as createServerFn } from "./server-Jk0aue_U.js";
import { z } from "zod";
import { r as requireAuth } from "./auth-middleware-V4hx-w8C.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router";
import "react/jsx-runtime";
import "@tanstack/react-router/ssr/server";
import "./auth.server-DQ_aLxx0.js";
import "node:crypto";
import "mongodb";
const PredictInput = z.object({
  steps: z.number().min(0).max(5e4),
  active_minutes: z.number().min(0).max(600),
  heart_rate: z.number().min(30).max(220),
  time_in_bed: z.number().min(0).max(24)
});
const predictAndSave_createServerFn_handler = createServerRpc({
  id: "1dc403caea15b16885e3957ced461800d622a8630d6eca4bc91d78779de59aa5",
  name: "predictAndSave",
  filename: "src/backend/predictions.mongo.ts"
}, (opts) => predictAndSave.__executeServer(opts));
const predictAndSave = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator((input) => PredictInput.parse(input)).handler(predictAndSave_createServerFn_handler, async ({
  data,
  context
}) => {
  const stepScore = Math.min(1, data.steps / 1e4);
  const activeScore = Math.min(1, data.active_minutes / 60);
  const hrScore = Math.max(0, 1 - Math.abs(data.heart_rate - 65) / 30);
  const composite = stepScore * 0.45 + activeScore * 0.35 + hrScore * 0.2;
  const efficiency = +Math.min(95, 60 + composite * 35).toFixed(1);
  const hours = +Math.min(9, data.time_in_bed * (efficiency / 100)).toFixed(2);
  const quality = efficiency > 80 ? "GOOD SLEEP" : "POOR SLEEP";
  const {
    getPredictionsCollection
  } = await import("./auth.server-DQ_aLxx0.js").then((n) => n.m);
  const collection = await getPredictionsCollection();
  const result = await collection.insertOne({
    user_id: context.userId,
    steps: data.steps,
    active_minutes: data.active_minutes,
    heart_rate: data.heart_rate,
    time_in_bed: data.time_in_bed,
    predicted_hours: hours,
    sleep_efficiency: efficiency,
    quality,
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  });
  if (!result.acknowledged) {
    throw new Error("Failed to save prediction.");
  }
  return {
    id: result.insertedId.toString(),
    predicted_hours: hours,
    sleep_efficiency: efficiency,
    quality
  };
});
const listMyPredictions_createServerFn_handler = createServerRpc({
  id: "758436f67a02747e4f292cbc2d09b12c0d0597acdec752c85fe0a7c39e504eac",
  name: "listMyPredictions",
  filename: "src/backend/predictions.mongo.ts"
}, (opts) => listMyPredictions.__executeServer(opts));
const listMyPredictions = createServerFn({
  method: "GET"
}).middleware([requireAuth]).handler(listMyPredictions_createServerFn_handler, async ({
  context
}) => {
  const {
    getPredictionsCollection
  } = await import("./auth.server-DQ_aLxx0.js").then((n) => n.m);
  const collection = await getPredictionsCollection();
  const rows = await collection.find({
    user_id: context.userId
  }).sort({
    created_at: -1
  }).limit(50).toArray();
  return rows.map((row) => ({
    ...row,
    id: row._id.toString(),
    created_at: row.created_at
  }));
});
const deletePrediction_createServerFn_handler = createServerRpc({
  id: "bbcbf951be73b10f1353034f9fd556ce29a3c75f9a0e2d23bb70ef23bf2325b5",
  name: "deletePrediction",
  filename: "src/backend/predictions.mongo.ts"
}, (opts) => deletePrediction.__executeServer(opts));
const deletePrediction = createServerFn({
  method: "POST"
}).middleware([requireAuth]).validator((input) => z.object({
  id: z.string().min(1)
}).parse(input)).handler(deletePrediction_createServerFn_handler, async ({
  data
}) => {
  const {
    getPredictionsCollection,
    ObjectId
  } = await import("./auth.server-DQ_aLxx0.js").then((n) => n.m);
  const collection = await getPredictionsCollection();
  const result = await collection.deleteOne({
    _id: new ObjectId(data.id)
  });
  if (result.deletedCount !== 1) {
    throw new Error("Prediction not found or could not be deleted.");
  }
  return {
    ok: true
  };
});
export {
  deletePrediction_createServerFn_handler,
  listMyPredictions_createServerFn_handler,
  predictAndSave_createServerFn_handler
};
