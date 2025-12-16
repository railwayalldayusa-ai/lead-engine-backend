/**
 * webhookSender.cjs
 * Safe hybrid-mode webhook sender
 */

const axios = require("axios");
const queue = require("./webhookQueue.cjs");
const monitor = require("../monitor/monitor.cjs");

const ALLOW_LIST = [
    "http://localhost:5001",
    "https://servicepro.ai",
    "https://your-future-endpoints.com"
];

module.exports.sendWebhook = async function (job) {
    if (!job) return;

    try {
        const isAllowed = ALLOW_LIST.some((base) => job.url.startsWith(base));
        if (!isAllowed) {
            console.log(`BLOCKED WEBHOOK → ${job.url}`);
            return queue.markDead(job.id);
        }

        const res = await axios.post(job.url, JSON.parse(job.payload), {
            timeout: 5000
        });

        console.log(`WEBHOOK SUCCESS → ${job.url}`);
        queue.markSuccess(job.id);
    } catch (err) {
        console.log(`WEBHOOK FAILED → ${err.message}`);

        if (job.attempts >= 5) {
            queue.markDead(job.id);
        } else {
            queue.markRetry(job.id, job.attempts);
        }
    }

    monitor.updateStatus("webhookSender", "running");
};
