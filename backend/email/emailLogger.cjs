"use strict";

/**
 * Persistent email logging
 */

const db = require("../db/database.cjs");

module.exports = async function logEmail({
  recipient,
  subject,
  status,
  error = null
}) {
  await db.run(
    `
    INSERT INTO email_logs (
      recipient,
      subject,
      status,
      error,
      created_at
    ) VALUES (?, ?, ?, ?, datetime('now'))
    `,
    [recipient, subject, status, error]
  );
};
