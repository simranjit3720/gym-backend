CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(100),
  address TEXT,
  gender VARCHAR(20),
  father_name VARCHAR(100),
  membership_plan VARCHAR(20),
  start_date DATE,
  due_date DATE,
  slot VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
