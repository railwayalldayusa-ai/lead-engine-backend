module.exports = function verifyLead(lead) {
    const text = `${lead.title} ${lead.description}`.toLowerCase();

    let verified = 0;
    let reason = "";

    // Simple logic before LLM upgrade
    if (text.includes("leak") || text.includes("storm") || text.includes("hail")) {
        verified = 1;
        reason = "Active roofing damage indicators found.";
    } else if (text.includes("repair") || text.includes("estimate")) {
        verified = 1;
        reason = "Homeowner explicitly requests roofing service.";
    } else {
        verified = 0;
        reason = "Insufficient direct homeowner intent.";
    }

    return { verified, reason };
};
