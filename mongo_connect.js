// MongoDB connection example using Node.js
// 1. Run 'npm install mongodb' in your project directory before using this script.

const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log('Connected successfully to MongoDB');
    // Example: List databases
    const adminDb = client.db().admin();
    const databases = await adminDb.listDatabases();
    console.log('Databases:', databases.databases.map(db => db.name));
  } catch (err) {
    console.error('MongoDB connection error:', err);
  } finally {
    await client.close();
  }
}

run();
