module.exports = async function seekerIntent(text) {
    const lower = text.toLowerCase();

    const signals = {
        roof: lower.includes("roof") || lower.includes("leak"),
        damage: lower.includes("hail") || lower.includes("storm"),
        urgency: lower.includes("urgent") || lower.includes("now") || lower.includes("asap")
    };

    const isRoofing =
        signals.roof ||
        signals.damage ||
        lower.includes("shingles") ||
        lower.includes("water coming in") ||
        lower.includes("tarps");

    let intent = "unknown";
    if (lower.includes("leak")) intent = "roof_leak";
    if (lower.includes("estimate")) intent = "estimate_request";
    if (lower.includes("replace") || lower.includes("new roof"))
        intent = "replacement";

    const urgency = signals.urgency ? 10 : 5;

    return { isRoofing, intent, urgency };
};
