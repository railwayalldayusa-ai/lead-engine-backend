module.exports.applyFilter = function applyFilter(leads, mode) {
    if (!Array.isArray(leads)) return [];

    if (mode === "seekers") {
        return leads.filter(l => l.type === "seeker");
    }

    if (mode === "providers") {
        return leads.filter(l => l.type === "provider");
    }

    return leads;
};
