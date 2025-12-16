const renderLeadList = require("./lead-list-view.cjs");
const showLeadDetail = require("./lead-detail-view.cjs");
const { markDuplicates } = require("./lead-utils.cjs");
const { loadLeads } = require("./db-loader.cjs");
const { applyFilter } = require("./lead-filters.cjs");

let filterMode = "all";
let leads = [];

async function refresh() {
    const raw = await loadLeads();
    leads = markDuplicates(applyFilter(raw, filterMode));
}

async function draw() {
    await refresh();
    renderLeadList(leads);
}

async function handleKey(key) {
    const k = key.toString().trim().toLowerCase();

    if (k === "q") {
        process.exit(0);
    }

    if (k === "s") {
        filterMode = "seekers";
        return draw();
    }

    if (k === "p") {
        filterMode = "providers";
        return draw();
    }

    if (k === "a") {
        filterMode = "all";
        return draw();
    }

    const index = Number(k) - 1;
    if (!isNaN(index) && leads[index]) {
        await showLeadDetail(leads[index]);
        return draw();
    }
}

process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.on("data", handleKey);

draw();
