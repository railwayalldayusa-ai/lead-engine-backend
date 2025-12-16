/**
 * TERMINAL UI BOOTSTRAP
 * ------------------------------------------------------
 * Provides:
 *  - Raw terminal mode
 *  - Keypress listener
 *  - Screen clearing + drawing helpers
 *  - Event emitter for the dashboard
 */

const readline = require("readline");
const EventEmitter = require("events");

class TerminalUI extends EventEmitter {
    constructor() {
        super();

        // Enable raw mode
        readline.emitKeypressEvents(process.stdin);
        if (process.stdin.isTTY) process.stdin.setRawMode(true);

        process.stdin.on("keypress", (str, key) => {
            this.emit("key", { str, key });
            if (key.sequence === "\u0003") { // CTRL+C
                this.shutdown();
            }
        });
    }

    clear() {
        process.stdout.write("\x1Bc");
    }

    write(text = "", newline = true) {
        process.stdout.write(text + (newline ? "\n" : ""));
    }

    center(text, width = process.stdout.columns) {
        const pad = Math.max(0, Math.floor((width - text.length) / 2));
        return " ".repeat(pad) + text;
    }

    box(textLines = []) {
        const width = process.stdout.columns;
        const line = "-".repeat(width);
        this.write("+" + line + "+");
        for (const t of textLines) this.write("¦" + t.padEnd(width) + "¦");
        this.write("+" + line + "+");
    }

    shutdown() {
        this.clear();
        this.write("Exiting dashboard...");
        process.exit(0);
    }
}

module.exports = new TerminalUI();
