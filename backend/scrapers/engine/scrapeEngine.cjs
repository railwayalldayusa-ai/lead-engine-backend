/**
 * SCRAPE ENGINE
 * -------------------------------------------------
 * Pipeline:
 *   1. run masterScraper
 *   2. normalize
 *   3. unify
 *   4. validate
 *   5. return final list
 */

const masterScraper = require("../masterScraper.cjs");
const normalize = require("../pipeline/normalize.cjs");
const unify = require("../pipeline/unify.cjs");
const validate = require("../pipeline/validate.cjs");

module.exports = async function scrapeEngine(city, category) {
    console.log("?? Scrape Engine Start:", city, category);

    const raw = await masterScraper(city, category);
    const norm = normalize(raw);
    const uniq = unify(norm);
    const good = validate(uniq);

    console.log("?? Scrape Engine Complete — Final Leads:", good.length);

    return good;
};
