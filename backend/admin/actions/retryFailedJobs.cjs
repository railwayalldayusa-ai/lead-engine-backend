const jobQueue = require("../../queue/jobQueue.cjs");

module.exports = async function retryFailedJobs() {
    const queue = jobQueue.loadQueue();

    const failed = queue.filter((j) => j.status === "failed");

    if (failed.length === 0) {
        console.log("\n? No failed jobs to retry");
        return;
    }

    console.log(`\n?? Retrying ${failed.length} jobs...`);

    failed.forEach(job => {
        job.status = "pending";
        delete job.error;
        delete job.finishedAt;
    });

    jobQueue.saveQueue(queue);
    console.log("? Failed jobs moved back to pending state");
};
