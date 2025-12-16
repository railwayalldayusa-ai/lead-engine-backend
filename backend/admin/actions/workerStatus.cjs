const jobQueue = require("../../queue/jobQueue.cjs");

module.exports = async function workerStatus() {
    const queue = jobQueue.loadQueue();
    const processing = queue.filter(j => j.status === "processing");

    console.log("\n?? WORKER STATUS:");

    if (processing.length === 0) {
        console.log("  Worker idle.");
    } else {
        processing.forEach(job => {
            console.log(`  Processing Job: ${job.id}`);
            console.log(`  City: ${job.city}`);
            console.log(`  Category: ${job.category}`);
            console.log(`  Started: ${new Date(job.startedAt).toLocaleString()}`);
        });
    }
};
