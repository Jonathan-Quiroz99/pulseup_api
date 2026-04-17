const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

// conexión a PostgreSQL (Render)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

app.post("/login", async (req, res) => {
  const { email, pass } = req.body;

  try {
    const result = await pool.query(
      "SELECT * FROM usuarios WHERE email=$1 AND pass=$2",
      [email, pass]
    );

    if (result.rows.length > 0) {
      res.json({ status: "ok" });
    } else {
      res.json({ status: "error" });
    }
  } catch (err) {
    res.json({ status: "error", msg: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});