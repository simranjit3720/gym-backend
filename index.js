// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json()); // body parser

// Health
app.get('/', (req, res) => res.send({ ok: true }));

// Register customer
app.post('/api/register', async (req, res) => {
  try {
    const {
      name, age, phone, email, address,
      gender, fathername, membership_plan,
      start_date, due_date, slot
    } = req.body;

    // Basic validation
    if (!name || !phone) return res.status(400).json({ error: 'name and phone required' });

    const q = `
      INSERT INTO customers
      (name, age, phone, email, address, gender, father_name, membership_plan, start_date, due_date, slot)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING *;
    `;
    const values = [name, age, phone, email, address, gender, fathername, membership_plan, start_date, due_date, slot];

    const { rows } = await pool.query(q, values);
    res.json({ success: true, customer: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// List customers (dev)
app.get('/api/customers', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM customers ORDER BY created_at DESC');
  res.json(rows);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
