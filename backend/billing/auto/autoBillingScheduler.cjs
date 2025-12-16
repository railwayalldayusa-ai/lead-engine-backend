/**
 * autoBillingScheduler.cjs
 * ----------------------------------------------------------
 * Runs monthly billing cycle:
 * - Generates invoice
 * - Sends Stripe charge
 * - Logs results
 */

const fs = require("fs");
const path = require("path");

const loadBuyers = () =>
    JSON.parse(fs.readFileSync(path.join(__dirname, "..", "buyers", "buyers.json")));

const invoiceGen = require("../invoiceGenerator.cjs");
const stripeBilling = require("../stripeBilling.cjs");

module.exports = async function runMonthlyBilling() {
    console.log("\n====================================");
    console.log("      📅 MONTHLY BILLING ENGINE");
    console.log("====================================\n");

    const buyers = loadBuyers();

    for (const buyer of buyers) {
        console.log(`\n🧾 Billing buyer: ${buyer.email}`);

        const invoice = invoiceGen.generateInvoice(buyer.id);
        if (!invoice) {
            console.log("⚠ No invoice data — skipping.");
            continue;
        }

        const result = await stripeBilling.chargeBuyer(buyer, invoice);

        if (result.success) {
            console.log(`✅ Invoice PAID: ${invoice.invoiceId}`);
        } else {
            console.log(`❌ Invoice FAILED: ${invoice.invoiceId}`);
        }
    }

    console.log("\n🎯 Billing cycle complete.");
};
