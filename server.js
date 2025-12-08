import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();

const { Pool } = pkg;

// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Test DB connection
(async () => {
  try {
    await pool.query("SELECT NOW()");
    console.log("Connected to Postgres");
  } catch (err) {
    console.error("Postgres Connection Error:", err);
  }
})();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Gym Backend running locally!" });
});

// ------------------
// REGISTER CUSTOMER
// ------------------
app.post("/api/register", async (req, res) => {
  const {
    name,
    age,
    phone,
    email,
    address,
    gender,
    fathername,
    membership_plan,
    start_date,
    due_date,
    slot
  } = req.body;

  try {
    const query = `
      INSERT INTO customers 
      (name, age, phone, email, address, gender, fathername, membership_plan, start_date, due_date, slot)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING id;
    `;

    const result = await pool.query(query, [
      name,
      age,
      phone,
      email,
      address,
      gender,
      fathername,
      membership_plan,
      start_date,
      due_date,
      slot,
    ]);

    res.json({
      success: true,
      message: "Customer registered successfully",
      customer_id: result.rows[0].id,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database insert error" });
  }
});

// ------------------
// GET ALL CUSTOMERS
// ------------------
app.get("/api/customers", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM customers ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Unable to fetch customers" });
  }
});

// ------------------
// GET CUSTOMER BY ID
// ------------------
app.get("/api/customer/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM customers WHERE id=$1", [
      req.params.id,
    ]);

    if (result.rows.length === 0)
      return res.status(404).json({ error: "Customer not found" });

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error fetching customer" });
  }
});

// ------------------
// DELETE CUSTOMER
// ------------------
app.delete("/api/customer/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM customers WHERE id=$1", [req.params.id]);
    res.json({ success: true, message: "Customer deleted" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting customer" });
  }
});

// ------------------
// START LOCAL SERVER
// ------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🔥 Local backend running at http://localhost:${PORT}`);
});
