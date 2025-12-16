module.exports = function upgradeLead(lead) {
    return `
?? Roofing Lead — Verified Homeowner

Issue Summary:
${lead.description}

Immediate Need Level: HIGH
Intent Type: ${lead.intent}

This homeowner is actively looking for help.
Respond quickly to secure the job.
    `;
};
