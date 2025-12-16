const fs = require("fs");
const path = require("path");

const queueFile = path.join(__dirname, "queue.json");

// Initialize queue file if missing
if (!fs.existsSync(queueFile)) {
    fs.writeFileSync(queueFile, JSON.stringify([]));
}

module.exports = {
    loadQueue() {
        return JSON.parse(fs.readFileSync(queueFile, "utf8"));
    },

    saveQueue(queue) {
        fs.writeFileSync(queueFile, JSON.stringify(queue, null, 2));
    },

    add(job) {
        const queue = this.loadQueue();
        queue.push({ ...job, status: "pending", createdAt: Date.now() });
        this.saveQueue(queue);
        return true;
    },

    next() {
        const queue = this.loadQueue();
        const nextJob = queue.find((job) => job.status === "pending");
        if (!nextJob) return null;

        nextJob.status = "processing";
        nextJob.startedAt = Date.now();
        this.saveQueue(queue);
        return nextJob;
    },

    complete(jobId) {
        const queue = this.loadQueue();
        const job = queue.find(j => j.id === jobId);
        if (!job) return;

        job.status = "done";
        job.finishedAt = Date.now();
        this.saveQueue(queue);
    },

    fail(jobId, error) {
        const queue = this.loadQueue();
        const job = queue.find(j => j.id === jobId);
        if (!job) return;

        job.status = "failed";
        job.error = error;
        job.finishedAt = Date.now();
        this.saveQueue(queue);
    }
};
