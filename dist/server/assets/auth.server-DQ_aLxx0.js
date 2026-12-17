import { randomBytes, createHash, timingSafeEqual } from "node:crypto";
import { MongoClient, ObjectId } from "mongodb";
const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || "sleep_prediction";
let _mongoClient = null;
let _indexesCreated = false;
async function ensureIndexes(client) {
  if (_indexesCreated) return;
  const db = client.db(MONGODB_DB);
  await Promise.all([
    db.collection("users").createIndex({ email: 1 }, { unique: true }),
    db.collection("sessions").createIndex({ token: 1 }, { unique: true }),
    db.collection("sessions").createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 }),
    db.collection("predictions").createIndex({ user_id: 1 }),
    db.collection("predictions").createIndex({ created_at: -1 })
  ]);
  _indexesCreated = true;
}
async function getMongoClient() {
  if (_mongoClient) return _mongoClient;
  if (!MONGODB_URI) {
    throw new Error(
      "Missing MONGODB_URI environment variable. Set MONGODB_URI to your MongoDB connection string."
    );
  }
  _mongoClient = new MongoClient(MONGODB_URI);
  await _mongoClient.connect();
  await ensureIndexes(_mongoClient);
  return _mongoClient;
}
async function getPredictionsCollection() {
  const client = await getMongoClient();
  return client.db(MONGODB_DB).collection("predictions");
}
const mongo_server = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ObjectId,
  getMongoClient,
  getPredictionsCollection
}, Symbol.toStringTag, { value: "Module" }));
const TOKEN_SIZE = 48;
async function findUserByEmail(email) {
  const client = await getMongoClient();
  return client.db().collection("users").findOne({ email: email.toLowerCase() });
}
async function findUserById(id) {
  const client = await getMongoClient();
  return client.db().collection("users").findOne({ _id: new (await import("mongodb")).ObjectId(id) });
}
async function createUser(email, passwordHash) {
  const client = await getMongoClient();
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const result = await client.db().collection("users").insertOne({
    email: email.toLowerCase(),
    password_hash: passwordHash,
    created_at: now,
    updated_at: now
  });
  return { id: result.insertedId.toString(), email: email.toLowerCase() };
}
async function verifyPassword(password, passwordHash) {
  const [salt, hash] = passwordHash.split("$");
  const derived = createHash("sha256").update(`${salt}${password}`).digest("hex");
  return timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(derived, "hex"));
}
function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = createHash("sha256").update(`${salt}${password}`).digest("hex");
  return `${salt}$${hash}`;
}
async function createSession(userId) {
  const token = randomBytes(TOKEN_SIZE).toString("hex");
  const expiresAt = new Date(Date.now() + 1e3 * 60 * 60 * 24 * 30).toISOString();
  const client = await getMongoClient();
  await client.db().collection("sessions").insertOne({
    user_id: userId,
    token,
    expires_at: expiresAt,
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  });
  return token;
}
async function findSession(token) {
  const client = await getMongoClient();
  return client.db().collection("sessions").findOne({ token, expires_at: { $gt: (/* @__PURE__ */ new Date()).toISOString() } });
}
async function deleteSession(token) {
  const client = await getMongoClient();
  await client.db().collection("sessions").deleteOne({ token });
}
export {
  createSession as a,
  findSession as b,
  createUser as c,
  deleteSession as d,
  findUserById as e,
  findUserByEmail as f,
  hashPassword as h,
  mongo_server as m,
  verifyPassword as v
};
