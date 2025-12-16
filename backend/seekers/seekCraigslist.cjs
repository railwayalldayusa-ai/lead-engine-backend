const { proxyFetch } = require("../proxy/proxyFetch.cjs");
const cheerio = require("cheerio");

module.exports.seekCraigslist = async function (keyword, city) {
    const url = `https://dallas.craigslist.org/search/sss?query=${encodeURIComponent(keyword)}`;

    try {
        const res = await proxyFetch(url);
        const html = await res.text();
        const $ = cheerio.load(html);

        const leads = [];
        $(".result-row").each((i, el) => {
            const title = $(el).find(".result-title").text().trim();
            const link = $(el).find(".result-title").attr("href");
            leads.push({ title, link, source: "craigslist", city });
        });

        return leads;
    } catch (err) {
        console.log("[Craigslist ERROR]:", err.message);
        return [];
    }
};
