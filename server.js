// Express server to handle student registration and store in MongoDB

const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;
// Read MongoDB config from config.json
const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8'));
const uri = config.mongoUri;
const client = new MongoClient(uri);
let db;


app.use(cors());
app.use(express.json());
// Serve static files (HTML, CSS, JS) from the project directory
app.use(express.static(__dirname));
// Serve index.html at root
app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'index.html'));
});

// Connect to MongoDB once at server start
async function connectDB() {
	try {
		await client.connect();
		db = client.db(config.dbName);
		console.log('Connected to MongoDB');
	} catch (err) {
		console.error('MongoDB connection error:', err);
	}
}

connectDB();

// Registration endpoint
app.post('/register', async (req, res) => {
	try {
		const student = req.body;
		if (!db) {
			return res.status(500).json({ error: 'Database not connected' });
		}
		const result = await db.collection('students').insertOne(student);
		res.status(201).json({ message: 'Student registered', id: result.insertedId });
	} catch (err) {
		console.error('Error registering student:', err);
		res.status(500).json({ error: 'Failed to register student' });
	}
});

// (Optional) Endpoint to get all students (for search)
app.get('/students', async (req, res) => {
	try {
		if (!db) {
			return res.status(500).json({ error: 'Database not connected' });
		}
		const students = await db.collection('students').find({}).toArray();
		res.json(students);
	} catch (err) {
		res.status(500).json({ error: 'Failed to fetch students' });
	}
});

app.listen(port, () => {
	console.log(`Server running at http://localhost:${port}`);
});
