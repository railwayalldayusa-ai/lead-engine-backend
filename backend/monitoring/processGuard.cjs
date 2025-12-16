"use strict";

/**
 * Prevent silent crashes in production
 */

process.on("unhandledRejection", err => {
  console.error("UNHANDLED PROMISE:", err);
  process.exit(1);
});

process.on("uncaughtException", err => {
  console.error("UNCAUGHT EXCEPTION:", err);
  process.exit(1);
});
