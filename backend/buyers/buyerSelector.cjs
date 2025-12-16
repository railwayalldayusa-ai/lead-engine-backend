/**
 * buyerSelector.cjs
 * Chooses correct buyers for a lead using:
 * - Category match
 * - Region match
 * - Buyer score
 * - Past behavior
 */

const db = require("../db/database.cjs");
const computeScore = require("./buyerScore.cjs").computeBuyerScore;

module.exports.selectBuyersForLead = async function (lead) {
    return new Promise((resolve) => {
        db.all(
            `
            SELECT id, email, categories, regions
            FROM buyers
            `,
            [],
            async (err, rows) => {
                if (!rows) return resolve([]);

                const matched = [];

                for (const buyer of rows) {
                    let catMatch = false;
                    let regionMatch = false;

                    try {
                        const cats = JSON.parse(buyer.categories || "[]");
                        const regs = JSON.parse(buyer.regions || "[]");

                        catMatch = cats.includes(lead.category);
                        regionMatch = regs.includes(lead.city);

                    } catch {}

                    if (!catMatch || !regionMatch) continue;

                    const score = await computeScore(buyer.id);

                    matched.push({
                        ...buyer,
                        score
                    });
                }

                matched.sort((a, b) => b.score - a.score);

                resolve(matched);
            }
        );
    });
};
