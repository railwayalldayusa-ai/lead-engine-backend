/**
 * outreachCron.cjs
 * -------------------------------------------------------------
 * Runs every 2 hours — checks for new businesses and triggers
 * outreachEngine.cjs.
 */

const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", "..", ".env") });

const db = require("../db/database.cjs");
const { sendOutreachToBusiness } = require("./outreachEngine.cjs");

async function run() {
    console.log("=== Outreach CRON Start ===");

    db.all("SELECT * FROM buyers", [], async (_, buyers) => {
        for (const buyer of buyers) {
            await sendOutreachToBusiness(buyer);
        }
    });
}

run();
