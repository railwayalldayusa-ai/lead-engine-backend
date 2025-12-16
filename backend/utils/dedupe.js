const logger = require("./logger");

function dedupeProviders(list) {
    const seen = new Map();
    const result = [];

    for (const p of list) {
        const key = (p.name + "|" + p.city).toLowerCase();

        if (!seen.has(key)) {
            seen.set(key, true);
            result.push(p);
        }
    }

    logger.debug(`Dedupe Providers: ${list.length} ? ${result.length}`);
    return result;
}

function dedupeSeekers(list) {
    const seen = new Map();
    const result = [];

    for (const s of list) {
        const key = (s.title + "|" + s.city).toLowerCase();

        if (!seen.has(key)) {
            seen.set(key, true);
            result.push(s);
        }
    }

    logger.debug(`Dedupe Seekers: ${list.length} ? ${result.length}`);
    return result;
}

module.exports = { dedupeProviders, dedupeSeekers };
