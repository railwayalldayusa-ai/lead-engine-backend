const jobQueue = require("./jobQueue.cjs");
const heartbeat = require("./heartbeat.cjs");

module.exports = {
    addScrape(city, category) {
        const jobId = Math.random().toString(36).slice(2);
        jobQueue.add({ id: jobId, city, category, type: "scrape" });
        console.log(`?? Added scrape job ${jobId}: ${city} / ${category}`);
        return jobId;
    },

    runHeartbeat() {
        heartbeat();
    }
};
