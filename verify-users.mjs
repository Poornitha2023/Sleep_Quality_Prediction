import { MongoClient } from 'mongodb';

async function verify() {
  const client = new MongoClient('mongodb://localhost:27017');
  
  try {
    await client.connect();
    const db = client.db('sleep_prediction');
    
    const usersCol = db.collection('users');
    const count = await usersCol.countDocuments();
    
    console.log(`Found ${count} users`);
    
    if (count > 0) {
      const users = await usersCol.find({}).toArray();
      console.log('\nUser data:');
      users.forEach(u => {
        console.log(`  Email: ${u.email}`);
        console.log(`  ID: ${u._id}`);
        console.log(`  Created: ${u.created_at}\n`);
      });
    }
  } finally {
    await client.close();
  }
}

verify().catch(console.error);
