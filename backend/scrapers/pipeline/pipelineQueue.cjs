/**
 * SCRAPER TASK QUEUE
 * ----------------------------------------------------
 * Allows stacking multiple scrape jobs.
 */

let queue = [];

module.exports = {
    enqueue(task) {
        queue.push(task);
    },
    dequeue() {
        return queue.shift();
    },
    isEmpty() {
        return queue.length === 0;
    },
    size() {
        return queue.length;
    }
};
