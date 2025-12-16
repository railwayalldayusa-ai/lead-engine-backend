/**
 * SCRAPER PIPELINE CONTROLLER
 * ------------------------------------------------------
 * Controls flow:
 *   1. Task Queue
 *   2. Worker execution
 *   3. Output routing
 */

const queue = require("./pipelineQueue.cjs");
const worker = require("./pipelineWorker.cjs");

module.exports = {
    async addTask(city, category) {
        queue.enqueue({ city, category });
    },

    async run() {
        while (!queue.isEmpty()) {
            const task = queue.dequeue();
            const result = await worker.process(task);
            console.log("Pipeline Output:", result.length, "leads");
        }
    }
};
