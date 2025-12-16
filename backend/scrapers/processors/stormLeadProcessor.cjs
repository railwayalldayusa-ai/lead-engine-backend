const axios = require("axios");
const crypto = require("crypto");
const db = require("../../db/db.cjs");
const deliverLeadToBuyers = require("../../buyer/deliverLead.cjs");

// ZIP lookup helper
async function getZipFromCity(city) {
    try {
        const clean = city.replace(/\s+/g, "-").toLowerCase();
        const url = `https://api.zippopotam.us/us/${clean}`;
        const r = await axios.get(url);
        return r.data.places?.[0]?.["post code"] || "00000";
    } catch {
        return "00000";
    }
}

module.exports = async function processStormLeads(rawLeads) {
    const processed = [];

    for (const raw of rawLeads) {
        const hash = crypto.createHash("sha256")
            .update(raw.description + raw.city)
            .digest("hex");

        // Check duplicate
        const exists = db.query("SELECT * FROM leads_unique WHERE hash = ?").get(hash);
        if (exists) {
            console.log("? Duplicate skipped");
            continue;
        }

        const zip = await getZipFromCity(raw.city);
        const urgency = Math.floor(Math.random() * 100);

        // Insert raw
        const insertRaw = db.query(`
            INSERT INTO leads_raw (source, description, city, state, url, keyword, contact_email, phone, scraped_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            raw.source,
            raw.description,
            raw.city,
            "",
            raw.url || "",
            "storm",
            raw.email || "",
            raw.phone || "",
            new Date().toISOString()
        );

        const rawId = insertRaw.lastInsertRowid;

        // Insert unique record
        db.query(`
            INSERT INTO leads_unique (raw_id, hash, created_at)
            VALUES (?, ?, ?)
        `).run(rawId, hash, new Date().toISOString());

        const finalLead = {
            raw_id: rawId,
            city: raw.city,
            zipcode: zip,
            urgency,
            description: raw.description,
            source: raw.source
        };

        processed.push(finalLead);

        // ?? AUTO DELIVERY
        await deliverLeadToBuyers(finalLead);
    }

    console.log("Storm lead processing complete:", processed.length);
    return processed;
};
