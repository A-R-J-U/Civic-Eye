import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

const db = neon(process.env.NEON_URL);

async function DbConnection() {
  try {
    const users = await db.query(`
            CREATE TABLE IF NOT EXISTS Users (
                user_id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                phone_number VARCHAR(15) UNIQUE NOT NULL,
                aadhar_id VARCHAR(20) UNIQUE NOT NULL,
                latitude FLOAT,
                longitude FLOAT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
    `);

    const departments = await db.query(
      `CREATE TABLE IF NOT EXISTS Departments (
        department_id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        contact_info VARCHAR(255)
    );`
    );

    const workers = await db.query(`CREATE TABLE IF NOT EXISTS Workers (
                worker_id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                phone_number VARCHAR(15) UNIQUE NOT NULL,
                department_id INT REFERENCES Departments(department_id),
                background_check BOOLEAN DEFAULT FALSE,
                latitude FLOAT,
                longitude FLOAT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );`);

    const complaints = await db.query(`CREATE TABLE IF NOT EXISTS Complaints (
                complaint_id SERIAL PRIMARY KEY,
                user_id INT REFERENCES Users(user_id),
                title VARCHAR(150) NOT NULL,
                description TEXT,
                image_url VARCHAR(255),
                latitude FLOAT,
                longitude FLOAT,
                metadata JSONB,
                status VARCHAR(50) DEFAULT 'Pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );`);

    console.log("Database connection successful:");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
}

export { db, DbConnection };
