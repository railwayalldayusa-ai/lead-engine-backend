/**
 * outreachManualTrigger.cjs — Send outreach manually
 */

const sqlite3 = require("sqlite3").verbose();
const axios = require("axios");
const dbPath = "C:\\projects\\lead-engine\\backend\\db\\leads.db";

const RESEND_API_KEY = process.env.RESEND_API_KEY;

function connect() {
    return new sqlite3.Database(dbPath);
}

module.exports.manualTriggerMenu = async function () {
    console.clear();

    console.log(`
==========================================
       Manual Outreach Sender
==========================================
1. Send outreach to ALL buyers
2. Send outreach to ONE buyer
3. Cancel
`);

    process.stdout.write("Choose option: ");

    process.stdin.once("data", async data => {
        const choice = data.toString().trim();

        if (choice === "1") {
            await sendToAll();
        } else if (choice === "2") {
            process.stdout.write("Enter buyer ID: ");
            process.stdin.once("data", async id => {
                await sendToBuyer(parseInt(id.toString()));
            });
        } else {
            console.log("Canceled.");
        }
    });
};

async function sendToAll() {
    const db = connect();

    db.all(`SELECT * FROM buyers`, [], async (err, buyers) => {
        if (err) return console.log("DB Error:", err.message);

        for (const b of buyers) {
            await sendEmail(b);
        }

        db.close();
    });
}

async function sendToBuyer(id) {
    const db = connect();

    db.get(`SELECT * FROM buyers WHERE id = ?`, [id], async (err, b) => {
        if (err) return console.log("DB Error:", err.message);
        if (!b) return console.log("No buyer found.");

        await sendEmail(b);
        db.close();
    });
}

async function sendEmail(buyer) {
    console.log(`Sending email to ${buyer.email}...`);

    try {
        await axios.post(
            "https://api.resend.com/emails",
            {
                from: "Lead Engine Outreach <outreach@leadengine.com>",
                to: buyer.email,
                subject: "Lead Engine Update",
                html: `<p>Hello ${buyer.email}, new leads are available.</p>`
            },
            {
                headers: { Authorization: `Bearer ${RESEND_API_KEY}` }
            }
        );

        log(buyer.id, buyer.email, "Manual outreach");

        console.log("   ✔ Sent");
    } catch (err) {
        console.log("   ✖ Error:", err.message);
    }
}

function log(id, email, summary) {
    const db = connect();

    db.run(
        `
        INSERT INTO outreach_log (buyer_id, email, sent_at, summary)
        VALUES (?, ?, ?, ?)
        `,
        [id, email, new Date().toISOString(), summary]
    );

    db.close();
}
