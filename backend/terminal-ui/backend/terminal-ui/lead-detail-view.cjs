const { exec } = require("child_process");
const os = require("os");

/**
 * Cross-platform URL opener
 * No external dependencies
 */
function openUrl(url) {
    if (!url) return;

    const platform = os.platform();

    if (platform === "win32") {
        exec(`start "" "${url}"`);
    } else if (platform === "darwin") {
        exec(`open "${url}"`);
    } else {
        exec(`xdg-open "${url}"`);
    }
}

module.exports = function showLeadDetail(lead) {
    console.clear();
    console.log("====================================");
    console.log("        LEAD DETAIL VIEW");
    console.log("====================================");
    console.log(`ID: ${lead.id}`);
    console.log(`Type: ${lead.type || "provider"}`);
    console.log(`Source: ${lead.source}`);
    console.log(`City: ${lead.city}`);
    console.log(`Category: ${lead.category}`);
    console.log(`Urgency: ${lead.urgency}`);
    console.log("------------------------------------");
    console.log(lead.description || "No description");
    console.log("------------------------------------");

    if (lead.url) {
        console.log("Opening source link...");
        openUrl(lead.url);
    }

    console.log("\nPress ENTER to return...");
};
