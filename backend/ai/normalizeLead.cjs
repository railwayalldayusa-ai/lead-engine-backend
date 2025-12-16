module.exports = function normalizeLead(lead) {
    let desc = lead.description || "";

    // Clean garbage formatting
    desc = desc.replace(/\s+/g, " ").trim();

    // Make a concise sellable version
    const clean = `
? Homeowner Lead Summary ?

Issue: ${desc}
City: ${lead.city}
Category: Roofing
Intent: Immediate homeowner interest
`;

    return clean;
};
