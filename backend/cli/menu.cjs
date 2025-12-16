/**
 * menu.cjs — FINAL VERSION
 * ---------------------------------------------
 * Clean, stable CLI control panel.
 */

const readline = require("readline");
const runHarvester = require("./runHarvester.cjs");
const googleScraper = require("../scrapers/sources/google.cjs");
const braveScraper = require("../scrapers/sources/brave.cjs");
const seekerIndex = require("../scrapers/seekers/seekerIndex.cjs");
const jobState = require("../scrapers/harvester/jobState.cjs");

function ask(q) {
    return new Promise(res => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        rl.question(q, ans => {
            rl.close();
            res(ans);
        });
    });
}

async function menu() {
    console.log("\n====================================");
    console.log("        LEAD ENGINE CONTROL PANEL");
    console.log("====================================\n");

    console.log("1. Run Single-City Scrape");
    console.log("2. Run MASSIVE Harvester");
    console.log("3. View Harvester Job State");
    console.log("4. Clear Job State");
    console.log("5. Exit\n");

    const choice = await ask("Select option: ");

    switch (choice) {
        case "1":
            const city = await ask("Enter city: ");
            console.log("Running scrapers for", city);

            const g = await googleScraper(city);
            const b = await braveScraper(city);
            const s = await seekerIndex(city);

            console.log("TOTAL:", g.length + b.length + s.length);
            break;

        case "2":
            await runHarvester();
            break;

        case "3":
            console.log(jobState.load());
            break;

        case "4":
            jobState.clear();
            console.log("Job state cleared.");
            break;

        case "5":
            console.log("Exiting...");
            process.exit(0);

        default:
            console.log("Invalid choice.");
    }

    setTimeout(menu, 300);
}

module.exports = menu;
