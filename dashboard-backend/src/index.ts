import express from 'express';
import { db } from './db.js';
import { demoUsers } from './schema.js';

const app = express();
const PORT = 8000;

// JSON middleware
app.use(express.json());

// Root GET route returning a short message
app.get('/', (req, res) => {
    res.send('Server is up and running with Neon & Drizzle ORM!');
});

// GET /users route
app.get('/users', async (req, res) => {
    try {
        const users = await db.select().from(demoUsers);
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
});

// Start server listening on port 8000 and log the URL
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
