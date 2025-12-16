/**
 * seekerScheduler.cjs
 * ---------------------------------------------------------
 * Runs all seekers, saves leads, notifies buyers.
 */

const path = require("path");

// Load DB correctly
const { db } = require("../../db/database.cjs");

// Load seekers
const reddit = require("../seekReddit.cjs");
const craigslist = require("../seekCraigslist.cjs");
const citydata = require("../seekCityData.cjs");

// Save + AI enrich
const saveLead = require("../../pipeline/saveLead.cjs");
const enrich = require("../../ai/aiEnricher.cjs");

// Notify buyers
const notifyBuyers = require("../../notifications/notifyBuyers.cjs");

console.log("💾 SQLite loaded:", db ? "OK" : "FAILED");

console.log(`
===================================
      🔥 SEEKER SCHEDULER 🔥
===================================
`);

(async () => {
    try {
        // List of seekers to run
        const seekers = [
            {
                name: "Reddit",
                fn: () => reddit("roofing", "Dallas TX")
            },
            {
                name: "Craigslist",
                fn: () => craigslist("roofing contractor", "Dallas TX")
            },
            {
                name: "CityData",
                fn: () => citydata("roofing", "Dallas TX")
            }
        ];

        for (const s of seekers) {
            console.log(`\n🔍 Running seeker: ${s.name} (roofing / Dallas TX)`);

            let leads = [];
            try {
                leads = await s.fn();
            } catch (err) {
                console.log(`[${s.name} ERROR]:`, err.message);
            }

            console.log(`📊 ${s.name} returned ${leads.length} leads`);

            let saved = 0;

            for (let lead of leads) {
                // AI enrichment
                lead = await enrich(lead);

                const ok = await saveLead(lead);
                if (ok) {
                    saved++;
                    await notifyBuyers(lead);
                }
            }

            console.log(`💾 Saved from ${s.name}: ${saved}`);
            console.log(`✅ ${s.name} COMPLETE`);
        }

        console.log("\n🎯 ALL SEEKERS FINISHED\n");

        process.exit(0);

    } catch (err) {
        console.log("FATAL SEEKER ERROR:", err.message);
        process.exit(1);
    }
})();
