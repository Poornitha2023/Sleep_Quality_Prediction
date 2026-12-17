import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { getMongoClient, MONGODB_DB } from "@/integrations/mongo.server";

const TOKEN_SIZE = 48;

export type AuthUser = {
  id: string;
  email: string;
};

export async function findUserByEmail(email: string) {
  const client = await getMongoClient();
  return client.db(MONGODB_DB).collection("users").findOne({ email: email.toLowerCase() });
}

export async function findUserById(id: string) {
  const client = await getMongoClient();
  return client.db(MONGODB_DB).collection("users").findOne({ _id: new (await import("mongodb")).ObjectId(id) });
}

export async function createUser(email: string, passwordHash: string) {
  const client = await getMongoClient();
  const now = new Date().toISOString();
  console.log("📝 Inserting user:", email);
  
  const result = await client.db(MONGODB_DB).collection("users").insertOne({
    email: email.toLowerCase(),
    password_hash: passwordHash,
    created_at: now,
    updated_at: now,
  });
  
  console.log("✅ User inserted with ID:", result.insertedId);
  console.log("   Acknowledged:", result.acknowledged);
  
  return { id: result.insertedId.toString(), email: email.toLowerCase() };
}

export async function verifyPassword(password: string, passwordHash: string) {
  const [salt, hash] = passwordHash.split("$");
  const derived = createHash("sha256").update(`${salt}${password}`).digest("hex");
  return timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(derived, "hex"));
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = createHash("sha256").update(`${salt}${password}`).digest("hex");
  return `${salt}$${hash}`;
}

export async function createSession(userId: string) {
  const token = randomBytes(TOKEN_SIZE).toString("hex");
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString();
  const client = await getMongoClient();
  await client.db(MONGODB_DB).collection("sessions").insertOne({
    user_id: userId,
    token,
    expires_at: expiresAt,
    created_at: new Date().toISOString(),
  });
  return token;
}

export async function findSession(token: string) {
  const client = await getMongoClient();
  return client
    .db(MONGODB_DB)
    .collection("sessions")
    .findOne({ token, expires_at: { $gt: new Date().toISOString() } });
}

export async function deleteSession(token: string) {
  const client = await getMongoClient();
  await client.db(MONGODB_DB).collection("sessions").deleteOne({ token });
}
