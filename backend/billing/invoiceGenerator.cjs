/**
 * invoiceGenerator.cjs
 * ----------------------------------------------------------
 * Produces invoice structures for email + Stripe billing.
 */

const crypto = require("crypto");
const path = require("path");
const fs = require("fs");

const BILLING_FILE = path.join(__dirname, "billing.json");

function loadBilling() {
    if (!fs.existsSync(BILLING_FILE)) return {};
    return JSON.parse(fs.readFileSync(BILLING_FILE, "utf8"));
}

module.exports = {
    generateInvoice(buyerId) {
        const billing = loadBilling();
        const entry = billing[buyerId];
        if (!entry) return null;

        const invoiceId = crypto.randomUUID();

        const invoice = {
            invoiceId,
            buyerId,
            month: entry.month,
            total: entry.total,
            items: entry.leads.map(l => ({
                description: `Lead: ${l.business_name} (${l.city})`,
                amount: l.price
            })),
            created_at: new Date().toISOString()
        };

        return invoice;
    }
};
