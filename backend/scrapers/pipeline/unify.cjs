/**
 * UNIFY PIPELINE
 * ---------------------------------------------------
 * Deduplicates records based on:
 *   - website
 *   - business name
 *   - phone number
 */

module.exports = function unify(records = []) {
    const seen = new Map();

    for (const r of records) {
        const key =
            r.website ||
            r.phone ||
            r.name?.toLowerCase() ||
            Math.random().toString(36);

        if (!seen.has(key)) seen.set(key, r);
    }

    return [...seen.values()];
};
