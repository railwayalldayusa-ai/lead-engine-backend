/**
 * start.cjs
 * ---------------------------------------------------------
 * Boot script for Lead Engine.
 */

require("dotenv").config({ path: __dirname + "/../.env" });

const initSchema = require("./db/schema.cjs");
const connect = require("./db/connect.cjs");

(async () => {
    console.log("⏳ Initializing database schema...");

    await initSchema();

    console.log("🔥 Loading CLI menu...");

    if (!process.env.RESEND_API_KEY) {
        console.log("❌ RESEND_API_KEY missing from environment.");
    } else {
        console.log("✅ Resend API Key Loaded.");
    }

    require("./cli/menu.cjs")();
})();
