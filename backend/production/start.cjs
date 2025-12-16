"use strict";

/**
 * Production entrypoint
 * - Crash guard
 * - Environment validation
 */

require("../monitoring/processGuard.cjs");
require("dotenv").config();

const required = [
  "NODE_ENV",
  "RESEND_API_KEY",
  "EMAIL_FROM"
];

const missing = required.filter(k => !process.env[k]);

if (missing.length) {
  console.error("MISSING ENV VARS:", missing.join(", "));
  process.exit(1);
}

console.log("PRODUCTION MODE:", process.env.NODE_ENV);
