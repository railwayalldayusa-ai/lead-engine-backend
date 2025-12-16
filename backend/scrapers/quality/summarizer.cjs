/**
 * SUMMARIZER ENGINE
 * -------------------------------------------------------
 * Creates a human-readable summary of the lead.
 * No AI API required — rule-based compression.
 */

module.exports.summarizeLead = function summarizeLead(text) {
    if (!text) return "No summary available.";

    const lower = text.toLowerCase();

    let summary = "Homeowner needs roofing assistance.";

    if (lower.includes("leak")) summary = "Homeowner reports a roof leak.";
    if (lower.includes("hail")) summary = "Possible hail damage claim.";
    if (lower.includes("repair")) summary = "Homeowner is looking for roof repairs.";
    if (lower.includes("replace")) summary = "Homeowner may need a roof replacement.";
    if (lower.includes("insurance") || lower.includes("claim"))
        summary = "Homeowner mentions insurance claim assistance.";
    if (lower.includes("urgent") || lower.includes("asap"))
        summary = "Urgent roofing issue reported.";

    return summary;
};
