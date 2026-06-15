import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./src/config/db.js";
import userRoutes from "./src/routes/userRoutes.js";
import errorHandler from "./src/middlewares/errorHandler.js";
import { createUserTable } from "./src/data/createUserTable.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware (must be before routes)
app.use(cors());
app.use(express.json());

// Create user table if it doesn't exist
createUserTable();

// Routes
app.get('/', (req, res) => {
    res.send("Welcome to the PostgreSQL CRUD API");
});

app.get('/demo', async (req, res) => {
    try {
        const result = await pool.query('SELECT current_database()');
        res.send(`The database name is ${result.rows[0].current_database}`);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

app.use('/api', userRoutes);

// Error handler (must be last)
app.use(errorHandler);
    







app.listen(PORT,()=>{
    console.log(`Server is running on the port : ${PORT}`);
});