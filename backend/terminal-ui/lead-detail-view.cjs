/**
 * LEAD DETAIL VIEW (PACK 3 — PATCHED)
 * ---------------------------------------------------------
 * Native browser opening (NO external dependencies)
 *
 * Controls:
 *  B = Back
 *  D = Delete
 *  O = Open link in browser
 *  C = Mark urgency to 100
 *  ?/? = Scroll description
 */

const ui = require("./terminal-bootstrap.cjs");
const db = require("./db.cjs");
const { exec } = require("child_process");

class LeadDetailView {
    constructor(lead) {
        this.lead = lead;
        this.scroll = 0;
    }

    render() {
        ui.clear();

        const { id, title, description, city, zipcode, source, url, urgency, emails, phones } = this.lead;

        ui.write(ui.center(`Lead #${id} — Detailed View`));
        ui.write(ui.center("=================================================="));
        ui.write("");

        ui.write(`TITLE:        ${title || "(none)"}`);
        ui.write(`CITY:         ${city || "N/A"}     ZIP: ${zipcode || "N/A"}`);
        ui.write(`SOURCE:       ${source || "N/A"}`);
        ui.write(`URL:          ${url || "N/A"}`);
        ui.write(`URGENCY:      ${urgency || 0}`);
        ui.write(`EMAILS:       ${emails || "(none)"}`);
        ui.write(`PHONES:       ${phones || "(none)"}`);
        ui.write("");

        ui.write("DESCRIPTION:");
        ui.write("----------------------------------------------");

        const lines = (description || "").split(/\r?\n/);
        const pageHeight = process.stdout.rows - 18;
        const visible = lines.slice(this.scroll, this.scroll + pageHeight);

        visible.forEach(line => ui.write(line));

        ui.write("");
        ui.write(ui.center("[?/? scroll]  [B] Back  [O] Open URL  [D] Delete  [C] Contacted  [Q] Quit"));
    }

    async handleKey({ key }) {
        if (!key) return;

        if (key.name === "up") {
            if (this.scroll > 0) this.scroll--;
            this.render();
        }

        if (key.name === "down") {
            this.scroll++;
            this.render();
        }

        if (key.name === "b") {
            this.emit("back");
        }

        if (key.name === "o") {
            if (this.lead.url) {
                const cmd =
                    process.platform === "win32"
                        ? `start "" "${this.lead.url}"`
                        : process.platform === "darwin"
                        ? `open "${this.lead.url}"`
                        : `xdg-open "${this.lead.url}"`;

                exec(cmd);
            }
        }

        if (key.name === "d") {
            await db.deleteLead(this.lead.id);
            this.emit("back");
        }

        if (key.name === "c") {
            await db.markUrgency(this.lead.id, 100);
            this.lead.urgency = 100;
            this.render();
        }

        if (key.name === "q") {
            ui.shutdown();
        }
    }

    mount() {
        this.render();
    }
}

const EventEmitter = require("events");
Object.setPrototypeOf(LeadDetailView.prototype, EventEmitter.prototype);

module.exports = LeadDetailView;
