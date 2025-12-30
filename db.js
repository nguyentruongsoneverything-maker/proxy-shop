const Database = require("better-sqlite3");

const db = new Database("proxy.db");

db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    balance INTEGER DEFAULT 0
  )
`).run();

module.exports = db;
