const db = require("../db/db.cjs");
const sendEmail = require("../notify/sendEmail.cjs");

module.exports = function runDrip() {
    const buyers = db.query("SELECT * FROM buyers WHERE active = 1").all();

    buyers.forEach(buyer => {
        sendEmail({
            to: buyer.email,
            subject: "Need More Roofing Leads?",
            text: `
Hi ${buyer.business_name},

We noticed your account is active.
We can send more premium homeowner roofing leads to your inbox.

Reply "YES" and we boost your delivery volume.

– LeadEngine AI
`
        });
    });

    console.log("? Drip emails sent.");
};
