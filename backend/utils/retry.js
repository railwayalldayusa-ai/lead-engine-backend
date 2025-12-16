const logger = require("./logger");

module.exports = async function retry(fn, attempts = 3, delay = 500) {
    let lastError;

    for (let i = 1; i <= attempts; i++) {
        try {
            return await fn();
        } catch (err) {
            lastError = err;
            logger.warn(`Retry attempt ${i}/${attempts} failed: ${err.message}`);
            await new Promise(r => setTimeout(r, delay + Math.random() * 200));
        }
    }

    logger.error("All retry attempts failed");
    throw lastError;
};
