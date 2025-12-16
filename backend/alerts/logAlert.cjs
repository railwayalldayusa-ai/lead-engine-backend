const db = require("../db/database.cjs");

module.exports = async function logAlert(type, message, meta = null) {
  await db.run(
    "INSERT INTO alerts (type, message, meta, created_at) VALUES (?, ?, ?, datetime('now'))",
    [type, message, meta ? JSON.stringify(meta) : null]
  );
};
