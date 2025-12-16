/**
 * webhookRouter.cjs
 * Buyer subscribers + lead dispatch
 */

const db = require("../db/database.cjs");
const queue = require("./webhookQueue.cjs");

module.exports.subscribe = function (buyerId, url) {
    db.run(
        `INSERT INTO webhook_subscribers (buyer_id, url) VALUES (?, ?)`,
        [buyerId, url]
    );
};

module.exports.dispatchLead = function (lead, buyers) {
    buyers.forEach((buyer) => {
        const payload = {
            buyer_id: buyer.id,
            lead
        };
        queue.enqueue(buyer.id, buyer.webhook_url, payload);
    });
};
