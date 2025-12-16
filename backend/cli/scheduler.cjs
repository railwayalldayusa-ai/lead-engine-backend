const cron = require("node-cron");
const runHarvester = require("./runHarvester.cjs");

module.exports = function startScheduler() {
    console.log("? Scheduler active ? Harvester runs nightly at 3:00 AM");

    cron.schedule("0 3 * * *", async () => {
        console.log("\n? 3:00 AM ? Running HARVESTER automatically...\n");
        await runHarvester();
    });
};
