#!/usr/bin/env node

const readline = require("readline");
const viewJobs = require("./actions/viewJobs.cjs");
const viewLeads = require("./actions/viewLeads.cjs");
const retryFailedJobs = require("./actions/retryFailedJobs.cjs");
const triggerScrape = require("./actions/triggerScrape.cjs");
const workerStatus = require("./actions/workerStatus.cjs");

console.log("============================================");
console.log("???  McKinney Roofing Experts — Admin Console");
console.log("============================================");
console.log("Commands:");
console.log("  jobs     - View queued jobs");
console.log("  leads    - View latest leads");
console.log("  retry    - Retry failed jobs");
console.log("  scrape   - Trigger new scrape job");
console.log("  worker   - Check worker status");
console.log("  exit     - Quit");
console.log("============================================");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "> "
});

rl.prompt();

rl.on("line", async (line) => {
    const cmd = line.trim();

    if (cmd === "jobs") await viewJobs();
    else if (cmd === "leads") await viewLeads();
    else if (cmd === "retry") await retryFailedJobs();
    else if (cmd === "scrape") await triggerScrape();
    else if (cmd === "worker") await workerStatus();
    else if (cmd === "exit") process.exit(0);
    else console.log("Unknown command");

    rl.prompt();
});
