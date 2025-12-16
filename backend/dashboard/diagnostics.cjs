/**
 * diagnostics.cjs — System diagnostic tests
 */

const axios = require("axios");
const sqlite3 = require("sqlite3").verbose();

const dbPath = "C:\\projects\\lead-engine\\backend\\db\\leads.db";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY;

function connect() {
    return new sqlite3.Database(dbPath);
}

module.exports.runDiagnostics = async function () {
    console.clear();
    console.log(`
==========================================
           SYSTEM DIAGNOSTICS
==========================================
`);

    await checkDB();
    await checkResend();
    await checkOpenAI();
    await checkProxy();

    console.log("\nDiagnostics complete.");
};

async function checkDB() {
    console.log("🗄  Checking database...");

    const db = connect();

    await new Promise(resolve => {
        db.get("SELECT name FROM sqlite_master LIMIT 1", [], err => {
            if (err) console.log("   ✖ DB ERROR:", err.message);
            else console.log("   ✔ Database OK");

            resolve();
        });
    });

    db.close();
}

async function checkResend() {
    console.log("📧 Checking Resend...");

    if (!RESEND_API_KEY) {
        console.log("   ✖ Missing API key");
        return;
    }

    try {
        await axios.get("https://api.resend.com/emails", {
            headers: { Authorization: `Bearer ${RESEND_API_KEY}` }
        });
        console.log("   ✔ Resend reachable");
    } catch {
        console.log("   ✖ Resend NOT reachable");
    }
}

async function checkOpenAI() {
    console.log("🤖 Checking OpenAI...");

    if (!OPENAI_API_KEY) {
        console.log("   ✖ Missing API key");
        return;
    }

    try {
        await axios.post(
            "https://api.openai.com/v1/chat/completions",
            {
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: "ping" }]
            },
            {
                headers: { Authorization: `Bearer ${OPENAI_API_KEY}` }
            }
        );

        console.log("   ✔ OpenAI reachable");
    } catch {
        console.log("   ✖ OpenAI NOT reachable");
    }
}

async function checkProxy() {
    console.log("🌎 Checking Oxylabs Proxy...");

    try {
        const res = await axios.get("https://ip.oxylabs.io/location", {
            proxy: {
                host: "pr.oxylabs.io",
                port: 7777,
                auth: {
                    username: "customer-railway_zWt0a-cc-US",
                    password: "Winter2025LEAD+"
                }
            }
        });

        console.log("   ✔ Proxy OK:", res.data.ip);
    } catch (err) {
        console.log("   ✖ Proxy error:", err.message);
    }
}
