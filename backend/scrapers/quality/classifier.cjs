/**
 * DAMAGE & URGENCY CLASSIFIER
 * -------------------------------------------------------
 * Determines:
 * - damageType: leak / hail / storm / general / insurance
 * - urgency: low / medium / high / emergency
 */

module.exports.classifyLead = function classifyLead(text) {
    if (!text) return { damageType: "unknown", urgency: "low" };

    const lower = text.toLowerCase();
    let damageType = "general";
    let urgency = "low";

    if (lower.includes("hail")) damageType = "hail damage";
    if (lower.includes("storm") || lower.includes("wind")) damageType = "storm damage";
    if (lower.includes("leak") || lower.includes("drip")) damageType = "leak";
    if (lower.includes("insurance") || lower.includes("claim")) damageType = "insurance claim";

    if (lower.includes("urgent") || lower.includes("asap")) urgency = "high";
    if (lower.includes("emergency")) urgency = "emergency";

    return { damageType, urgency };
};
