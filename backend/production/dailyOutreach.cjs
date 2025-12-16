"use strict";

/**
 * Daily Outreach Job
 * - Runs outreach once per day
 * - Safe for cron / Task Scheduler
 */

require("./start.cjs");

const { exec } = require("child_process");

console.log("DAILY OUTREACH STARTED");

exec(
  "node backend/outreach/runOutreach.cjs",
  (err, stdout, stderr) => {
    if (err) {
      console.error("OUTREACH ERROR:", err.message);
      process.exit(1);
    }

    if (stderr) {
      console.error("OUTREACH STDERR:", stderr);
    }

    console.log(stdout);
    console.log("DAILY OUTREACH COMPLETE");
    process.exit(0);
  }
);
