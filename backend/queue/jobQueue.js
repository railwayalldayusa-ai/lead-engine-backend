const logger = require("../utils/logger");

const jobs = {};

module.exports = {
    createJob() {
        const id = Date.now().toString();
        jobs[id] = { status: "pending", created: new Date().toISOString() };
        logger.job(id, "Job created");
        return id;
    },

    getJob(id) {
        return jobs[id];
    },

    startJob(id) {
        jobs[id].status = "running";
        jobs[id].started = new Date().toISOString();
        logger.job(id, "Job started");
    },

    finishJob(id, result) {
        jobs[id].status = "done";
        jobs[id].finished = new Date().toISOString();
        jobs[id].result = result;
        logger.job(id, "Job finished");
    },

    failJob(id, error) {
        jobs[id].status = "error";
        jobs[id].error = error.message || "Unknown error";
        logger.job(id, "Job failed");
    }
};
