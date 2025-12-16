const google = require("./googleBusiness.cjs");
const yelp = require("./yelpBusiness.cjs");
const yp = require("./yellowPages.cjs");
const emailFinder = require("./emailFinder.cjs");
const { saveBusiness } = require("../utils/saveBusinessToDB.cjs");

module.exports = async function businessIndex(category, city) {
    console.log("[BUSINESS SCRAPERS] Running...");

    const g = await google(category, city);
    const y = await yelp(category, city);
    const ypp = await yp(category, city);

    const all = [...g, ...y, ...ypp];

    console.log("[BUSINESS SCRAPERS] Found:", all.length);

    // Email enrichment
    for (const biz of all) {
        const emails = await emailFinder(biz.business_name, biz.website);
        biz.emails = emails.join(", ");
        saveBusiness(biz);
    }

    return all;
};
