/**
 * menu.cjs
 * --------------------------------------------------
 * CLI for Lead Engine.
 */

const readline = require("readline");
const runSingleScrape = require("./scrapers/singleCity.cjs");
const runMassiveHarvester = require("./harvester/harvest.cjs");
const jobState = require("./harvester/jobState.cjs");

module.exports = function startMenu() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const menu = `
====================================
        LEAD ENGINE CONTROL PANEL
====================================

1. Run Single-City Scrape
2. Run MASSIVE Harvester
3. View Harvester Job State
4. Clear Job State
5. Exit

Select option: `;

    rl.question(menu, async (answer) => {
        switch (answer.trim()) {
            case "1":
                await runSingleScrape();
                break;

            case "2":
                await runMassiveHarvester();
                break;

            case "3":
                console.log("📄 Current job state:", jobState.load());
                break;

            case "4":
                jobState.clear();
                console.log("🧹 Job state cleared.");
                break;

            case "5":
                console.log("👋 Exiting...");
                process.exit(0);
                break;

            default:
                console.log("❌ Invalid option");
        }

        rl.close();
        startMenu();
    });
};
