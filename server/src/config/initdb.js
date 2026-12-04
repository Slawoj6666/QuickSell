import pool from "./db.js";

export const initTables = async () => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Matches your register() and login() queries
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    // Standard schema for connect-pg-simple (if using Postgres for express-session)
    await client.query(`
      CREATE TABLE IF NOT EXISTS "session" (
        "sid" VARCHAR NOT NULL COLLATE "default",
        "sess" JSON NOT NULL,
        "expire" TIMESTAMP(6) NOT NULL,
        CONSTRAINT "session_pkey" PRIMARY KEY ("sid")
      );
    `);

    await client.query(`
      CREATE INDEX IF NOT EXISTS "IDX_session_expire" ON "session" ("expire");
    `);

    await client.query("COMMIT");
    console.log("Database tables verified.");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Failed to initialize database tables:", err);
    throw err;
  } finally {
    client.release();
  }
};
