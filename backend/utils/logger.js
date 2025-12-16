const fs = require("fs");
const path = require("path");

const DEBUG_MODE = true;  // FULL VERBOSE MODE ENABLED
const LOG_FILE = path.join(__dirname, "..", "logs", "app.log");

// ANSI Colors
const COLORS = {
    RESET: "\x1b[0m",
    RED: "\x1b[31m",
    YELLOW: "\x1b[33m",
    GREEN: "\x1b[32m",
    CYAN: "\x1b[36m",
    WHITE: "\x1b[37m"
};

function timestamp() {
    return new Date().toISOString().replace("T", " ").split(".")[0];
}

function write(level, message, color = COLORS.WHITE) {
    const line = `[${timestamp()}] [${level}] ${message}`;

    console.log(color + line + COLORS.RESET);

    fs.appendFileSync(LOG_FILE, line + "\n", "utf8");
}

module.exports = {
    DEBUG_MODE,

    info: (msg) => write("INFO", msg, COLORS.GREEN),
    warn: (msg) => write("WARN", msg, COLORS.YELLOW),
    error: (msg) => write("ERROR", msg, COLORS.RED),

    debug: (msg) => {
        if (DEBUG_MODE) write("DEBUG", msg, COLORS.WHITE);
    },

    job: (id, msg) => write("JOB", `[${id}] ${msg}`, COLORS.CYAN)
};
