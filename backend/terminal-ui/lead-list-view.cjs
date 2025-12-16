const colors = require("./ui-colors.cjs");

class LeadListView {
    render(leads) {
        console.clear();

        console.log(
            colors.bold +
            "McKinney Roofing Experts | Lead Dashboard" +
            colors.reset
        );
        console.log("=".repeat(60));
        console.log("");

        if (!Array.isArray(leads) || leads.length === 0) {
            console.log(colors.gray + "NO LEADS FOUND" + colors.reset);
            return;
        }

        leads.forEach((lead, i) => {
            const index = `[${i + 1}]`.padEnd(5);

            const type =
                lead.type === "seeker"
                    ? colors.cyan + "[SEEKER]" + colors.reset
                    : colors.green + "[PROVIDER]" + colors.reset;

            const urgency =
                lead.urgency >= 75
                    ? colors.red + "HIGH" + colors.reset
                    : lead.urgency >= 40
                        ? colors.yellow + "MED" + colors.reset
                        : colors.gray + "LOW" + colors.reset;

            const city = lead.city ? `(${lead.city})` : "";
            const desc = lead.description || "";

            console.log(
                `${index} ${type} ${urgency} ${city} ${desc}`
            );
        });

        console.log("");
        console.log(
            colors.gray +
            "S = seekers | P = providers | A = all | Q = quit | 1-9 = open lead" +
            colors.reset
        );
    }
}

module.exports = LeadListView;
