/**
 * QUALITY ENGINE (RELAXED MODE)
 * Lets through ALL roofing leads that contain:
 * roof, roofing, leak, storm, hail, insulation
 */

const logger = require("../utils/logger.cjs");

module.exports = function qualityEngine(leads) {
    logger.info("[QUALITY] Starting quality scan...");

    const keywords = ["roof", "roofing", "leak", "hail", "storm", "repair"];

    const filtered = leads.filter(l => {
        const text = JSON.stringify(l).toLowerCase();
        return keywords.some(k => text.includes(k));
    });

    logger.info(`[QUALITY] Filtered ? ${filtered.length} high-quality leads`);

    return filtered;
};
