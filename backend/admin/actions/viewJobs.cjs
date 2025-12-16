const jobQueue = require("../../queue/jobQueue.cjs");

module.exports = async function viewJobs() {
    const queue = jobQueue.loadQueue();

    console.log("\n?? JOB QUEUE:");
    if (queue.length === 0) {
        console.log("  (no jobs)");
        return;
    }

    for (const job of queue) {
        console.log(`- ID: ${job.id}`);
        console.log(`  Status: ${job.status}`);
        console.log(`  City: ${job.city}`);
        console.log(`  Category: ${job.category}`);
        console.log(`  Created: ${new Date(job.createdAt).toLocaleString()}\n`);
    }
};
