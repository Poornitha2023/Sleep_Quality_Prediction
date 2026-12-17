import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const MONGODB_DB = process.env.MONGODB_DB || 'sleep_prediction';

async function checkDatabase() {
  let client;
  try {
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    
    // List all databases
    const adminDb = client.db("admin");
    const databases = await adminDb.admin().listDatabases();
    
    console.log('\n📚 ALL MONGODB DATABASES:');
    console.log('=====================================');
    databases.databases.forEach(db => {
      console.log(`   📁 ${db.name}`);
    });
    console.log('');
    
    const db = client.db(MONGODB_DB);
    
    // Check users collection
    const userCount = await db.collection('users').countDocuments();
    console.log('\n📊 DATABASE CHECK - sleep_prediction');
    console.log('=====================================\n');
    
    console.log('👥 USERS COLLECTION:');
    console.log(`   Total users: ${userCount}`);
    
    if (userCount > 0) {
      const users = await db.collection('users').find({}).toArray();
      users.forEach((user, idx) => {
        console.log(`\n   User ${idx + 1}:`);
        console.log(`   - ID: ${user._id}`);
        console.log(`   - Email: ${user.email}`);
        console.log(`   - Created: ${user.created_at}`);
      });
    }
    
    // Check sessions collection
    const sessionCount = await db.collection('sessions').countDocuments();
    console.log(`\n\n🔑 SESSIONS COLLECTION:`);
    console.log(`   Total sessions: ${sessionCount}`);
    
    if (sessionCount > 0) {
      const sessions = await db.collection('sessions').find({}).toArray();
      sessions.forEach((session, idx) => {
        console.log(`\n   Session ${idx + 1}:`);
        console.log(`   - User ID: ${session.user_id}`);
        console.log(`   - Token: ${session.token.substring(0, 20)}...`);
        console.log(`   - Expires: ${session.expires_at}`);
      });
    }
    
    // Check predictions collection
    const predCount = await db.collection('predictions').countDocuments();
    console.log(`\n\n📈 PREDICTIONS COLLECTION:`);
    console.log(`   Total predictions: ${predCount}`);
    
    console.log('\n=====================================\n');
    
  } catch (error) {
    console.error('❌ Database Error:', error.message);
  } finally {
    if (client) await client.close();
  }
}

checkDatabase();
