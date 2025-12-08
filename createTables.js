import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();
const { Pool } = pkg;

// Connect to Neon
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// SQL to create the customers table
const createTableQuery = `
CREATE TABLE IF NOT EXISTS customers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT,
    phone VARCHAR(20),
    email VARCHAR(100),
    address TEXT,
    gender VARCHAR(10),
    fathername VARCHAR(100),
    membership_plan VARCHAR(20),
    start_date DATE,
    due_date DATE,
    slot VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;


(async () => {
  try {
    await pool.query(createTableQuery);
    console.log("✅ Customers table created successfully in Neon!");
  } catch (err) {
    console.error("❌ Error creating table:", err);
  } finally {
    await pool.end();
  }
})();
