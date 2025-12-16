/**
 * healthServer.cjs
 * ----------------------------------------------------------------
 * Tiny express server that displays the system health JSON.
 */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const logFile = path.join(__dirname, "status.json");

app.get("/status", (req, res) => {
    if (!fs.existsSync(logFile)) {
        return res.json({ error: "No status yet" });
    }
    const json = JSON.parse(fs.readFileSync(logFile, "utf8"));
    res.json(json);
});

app.listen(6061, () => {
    console.log("🟢 Health monitor running at http://localhost:6061/status");
});
