import 'dotenv/config'
import express, { Request, Response } from 'express';
import {Pool} from 'pg'
const app = express();
const port = 5000;
const pool = new Pool({
  connectionString:process.env.DB_URL
})

const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(140) UNIQUE NOT NULL,
    age INT,
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos(
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT false,
    due_date DATE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `)
}

initDB();

app.use(express.json());

app.get('/', (req:Request, res:Response) => {
  res.send('Hello Zakaria!')
})

app.post('/', (req:Request, res:Response) => {
  console.log(req.body);
  res.status(200).json({
    success: true
  })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})