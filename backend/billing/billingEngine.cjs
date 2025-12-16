/**
 * billingEngine.cjs
 * ----------------------------------------------------------
 * Core billing logic:
 * - Computes cost per lead
 * - Tracks buyer balances
 * - Updates monthly totals
 */

const fs = require("fs");
const path = require("path");

const BUYER_FILE = path.join(__dirname, "..", "buyers", "buyers.json");
const BILLING_FILE = path.join(__dirname, "billing.json");

function loadBuyers() {
    if (!fs.existsSync(BUYER_FILE)) return [];
    return JSON.parse(fs.readFileSync(BUYER_FILE, "utf8"));
}

function saveBuyers(data) {
    fs.writeFileSync(BUYER_FILE, JSON.stringify(data, null, 2));
}

function loadBilling() {
    if (!fs.existsSync(BILLING_FILE)) return {};
    return JSON.parse(fs.readFileSync(BILLING_FILE, "utf8"));
}

function saveBilling(data) {
    fs.writeFileSync(BILLING_FILE, JSON.stringify(data, null, 2));
}

module.exports = {
    recordLeadCharge(buyerId, lead) {
        const buyers = loadBuyers();
        const billing = loadBilling();

        const buyer = buyers.find(b => b.id === buyerId);
        if (!buyer) return;

        if (!billing[buyerId]) {
            billing[buyerId] = {
                buyerId,
                month: new Date().toISOString().slice(0, 7),
                total: 0,
                leads: []
            };
        }

        billing[buyerId].leads.push({
            id: lead.id,
            business_name: lead.business_name,
            city: lead.city,
            urgency: lead.urgency,
            price: buyer.price_per_lead,
            timestamp: new Date().toISOString()
        });

        billing[buyerId].total += buyer.price_per_lead;

        saveBilling(billing);
        console.log(`💰 Recorded charge → Buyer ${buyer.email} = $${buyer.price_per_lead}`);
    }
};
