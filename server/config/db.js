const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.connect()
  .then(() => console.log("Supabase PostgreSQL Connected"))
  .catch(err => console.log("DB Connection Error:", err.message));

module.exports = pool;