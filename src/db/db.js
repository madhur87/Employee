const Database = require("better-sqlite3");

const db = new Database("database.db");

db.prepare(`
  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullName TEXT,
    jobTitle TEXT,
    country TEXT,
    salary REAL
  )
`).run();

module.exports = db;