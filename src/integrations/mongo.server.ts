import { MongoClient, ObjectId } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || "sleep_prediction";

let _mongoClient: MongoClient | null = null;
let _indexesCreated = false;

async function ensureIndexes(client: MongoClient) {
  if (_indexesCreated) return;
  const db = client.db(MONGODB_DB);

  await Promise.all([
    db.collection("users").createIndex({ email: 1 }, { unique: true }),
    db.collection("sessions").createIndex({ token: 1 }, { unique: true }),
    db.collection("sessions").createIndex({ expires_at: 1 }, { expireAfterSeconds: 0 }),
    db.collection("predictions").createIndex({ user_id: 1 }),
    db.collection("predictions").createIndex({ created_at: -1 }),
  ]);

  _indexesCreated = true;
}

async function getMongoClient(): Promise<MongoClient> {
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

export async function getPredictionsCollection() {
  const client = await getMongoClient();
  return client.db(MONGODB_DB).collection("predictions");
}

export { ObjectId };
export { getMongoClient };
export { MONGODB_DB };
