/**
 * sqlite.cjs
 * ---------------------------------------------------------
 * Compatibility wrapper for scrapers expecting a SQLite
 * connection module at ../../db/sqlite.cjs
 *
 * This simply re-exports the REAL database connection
 * from database.cjs so all scraper pipelines work.
 */

const db = require("./database.cjs");

module.exports = db;
