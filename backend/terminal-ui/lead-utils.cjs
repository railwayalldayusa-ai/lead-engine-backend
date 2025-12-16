/**
 * Marks obvious duplicates in-memory.
 * Safe: does NOT modify DB.
 */
module.exports.markDuplicates = function markDuplicates(leads) {
    const seen = new Set();

    return leads.map(lead => {
        const key = `${lead.source}:${lead.description}`;

        if (seen.has(key)) {
            return { ...lead, duplicate: true };
        }

        seen.add(key);
        return lead;
    });
};
