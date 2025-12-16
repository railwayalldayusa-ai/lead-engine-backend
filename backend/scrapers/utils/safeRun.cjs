/**
 * SAFE RUN WRAPPER
 * ------------------------------------------------------
 * Ensures a scraper never crashes the master process.
 * Always returns:
 *   { ok: boolean, result: Array }
 */

module.exports = async function safeRun(name, fn) {
    try {
        console.log(`?? Running: ${name}`);
        const out = await fn();
        return { ok: true, result: Array.isArray(out) ? out : [] };
    } catch (err) {
        console.log(`? Error in ${name}:`, err.message);
        return { ok: false, result: [] };
    }
};
