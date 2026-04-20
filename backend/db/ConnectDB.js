const { Pool } = require("pg");

const ConnectDB = async () => {
  const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    port: 5432,
    ssl: {
  rejectUnauthorized: false
}
  });

  try {
    await pool.query("SELECT 1");
    console.log("✅ PostgreSQL Connected");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS ${process.env.DB_TABLENAME} (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("✅ Table Ready");

    return pool;
  } catch (err) {
    console.error("❌ DB Connection Error:", err);
    throw err;
  }
};

module.exports = ConnectDB;
