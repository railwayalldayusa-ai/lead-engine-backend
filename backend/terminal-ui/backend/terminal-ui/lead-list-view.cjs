const colors = require("./ui-colors.cjs");

function urgencyLabel(score) {
    if (score >= 70) return colors.red + "HIGH" + colors.reset;
    if (score >= 40) return colors.yellow + "MED " + colors.reset;
    return colors.green + "LOW " + colors.reset;
}

module.exports = function renderLeadList(leads) {
    console.clear();
    console.log(colors.bold + "=========== LEADS ===========" + colors.reset);
    console.log("");

    leads.forEach((lead, i) => {
        const typeLabel =
            lead.type === "seeker"
                ? colors.cyan + "[SEEKER]" + colors.reset
                : colors.gray + "[PROVIDER]" + colors.reset;

        const urgency = urgencyLabel(lead.urgency || 0);

        console.log(
            `${i + 1}. ${typeLabel} ${urgency} ${lead.category}  ${lead.description?.slice(0, 80) || ""}`
        );
    });

    console.log("");
    console.log("[S] seekers  [P] providers  [A] all   [#] open   [Q] quit");
};
