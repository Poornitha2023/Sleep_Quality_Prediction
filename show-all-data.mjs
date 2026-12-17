import { MongoClient } from 'mongodb';

async function showAllData() {
  const client = new MongoClient('mongodb://localhost:27017');
  
  try {
    await client.connect();
    const db = client.db('sleep_prediction');
    
    console.log('\n📊 COMPLETE MONGODB DATA - sleep_prediction');
    console.log('=====================================\n');
    
    // Users
    const users = await db.collection('users').find({}).toArray();
    console.log(`👥 USERS COLLECTION (${users.length} documents):`);
    users.forEach(u => {
      console.log(`\n  • Email: ${u.email}`);
      console.log(`    ID: ${u._id}`);
      console.log(`    Created: ${u.created_at}`);
      console.log(`    Password Hash: ${u.password_hash.substring(0, 30)}...`);
    });
    
    // Sessions
    const sessions = await db.collection('sessions').find({}).toArray();
    console.log(`\n🔑 SESSIONS COLLECTION (${sessions.length} documents):`);
    sessions.forEach(s => {
      console.log(`\n  • User ID: ${s.user_id}`);
      console.log(`    Token: ${s.token.substring(0, 30)}...`);
      console.log(`    Expires: ${s.expires_at}`);
      console.log(`    Created: ${s.created_at}`);
    });
    
    // Predictions
    const predictions = await db.collection('predictions').find({}).toArray();
    console.log(`\n📈 PREDICTIONS COLLECTION (${predictions.length} documents)`);
    
    console.log('\n=====================================\n');
    
  } finally {
    await client.close();
  }
}

showAllData().catch(console.error);
