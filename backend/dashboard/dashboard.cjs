/**
 * dashboard.cjs — Main Control Panel
 */

const path = require("path");
const readline = require("readline");
const analytics = require("./analytics.cjs");
const logViewer = require("./logViewer.cjs");
const outreachManual = require("./outreachManualTrigger.cjs");
const diagnostics = require("./diagnostics.cjs");

function menu() {
    console.clear();
    console.log(`
==========================================
         LEAD ENGINE CONTROL PANEL
==========================================
1. Outreach Overview (7-day analytics)
2. View Outreach Log
3. View Buyer Registry
4. Manual Outreach Trigger
5. System Diagnostics
6. Exit
`);

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    rl.question("Select option: ", async answer => {
        rl.close();

        switch (answer.trim()) {
            case "1":
                await analytics.show7DayAnalytics();
                break;

            case "2":
                await logViewer.showLogs();
                break;

            case "3":
                await logViewer.showBuyers();
                break;

            case "4":
                await outreachManual.manualTriggerMenu();
                break;

            case "5":
                await diagnostics.runDiagnostics();
                break;

            case "6":
                console.log("Goodbye.");
                process.exit(0);
                break;

            default:
                console.log("Invalid option.");
        }

        console.log("\nPress ENTER to return to menu...");
        process.stdin.once("data", () => menu());
    });
}

menu();
