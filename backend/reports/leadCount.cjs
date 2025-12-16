"use strict";

/**
 * Lead Count Report
 * Uses db.all() (compatible with your DB wrapper)
 */

const db = require("../db/database.cjs");

(async () => {
  try {
    const rows = await db.all("SELECT COUNT(*) AS total FROM leads");
    console.log("TOTAL LEADS:", rows[0].total);
  } catch (err) {
    console.error("LEAD COUNT FAILED:", err.message);
    process.exit(1);
  }
})();
