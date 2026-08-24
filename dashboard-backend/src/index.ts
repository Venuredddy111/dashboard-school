import express from 'express';
import { db } from './db.js';
import { departments } from './schema.js';
import subjectsRouter from './routes/subjects.js';
import router from './routes/subjects.js';
import cors from 'cors';


const app = express();
const PORT = 8000;

if(!process.env.FRONTEND_URL) {
    throw new Error('FRONTEND_URL is nopt set in .env file')
}
app.use(cors({
    origin : process.env.FRONTEND_URL,
    methods : ['GET' , 'POST' , 'PUT' , 'DELETE'],
    credentials : true
}))

// JSON middleware
app.use(express.json());

app.use('/api/subjects' , subjectsRouter)

// Root GET route returning a short message
app.get('/', (req, res) => {
    res.send('Server is up and running with Neon & Drizzle ORM!');
});


app.use('/subjects', subjectsRouter);

// Start server listening on port 8000 and log the URL
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
