const jobQueue = require("./jobQueue.cjs");

module.exports = function heartbeat(maxProcessingTimeMs = 600000) { // 10 min default
    const queue = jobQueue.loadQueue();

    const now = Date.now();
    const stuckJobs = queue.filter(
        (job) => job.status === "processing" && now - job.startedAt > maxProcessingTimeMs
    );

    for (const stuck of stuckJobs) {
        console.log(`?? Stuck Job Detected: ${stuck.id}`);
        jobQueue.fail(stuck.id, "Stuck / timed out");
    }
};
