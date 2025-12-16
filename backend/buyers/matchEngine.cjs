/**
 * matchEngine.cjs
 * ---------------------------------------------------------
 * Matches leads to buyers using category + city proximity.
 */

const { load } = require("../buyers/buyers.cjs");

module.exports = function matchBuyers(lead) {
    const buyers = load();

    return buyers.filter(b => {
        const cityMatch =
            b.city.toLowerCase().includes(lead.address.toLowerCase().split(" ")[0]);

        const categoryMatch =
            b.categories.includes(lead.category) ||
            lead.category.toLowerCase().includes("roof");

        return cityMatch && categoryMatch;
    });
};
