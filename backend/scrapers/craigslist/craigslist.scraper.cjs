const fetch = require("node-fetch");
const cheerio = require("cheerio");
const regions = require("./craigslist.cities.cjs");
const keywords = require("./craigslist.keywords.cjs");

function urgency(text) {
  if (/hail|storm|insurance/i.test(text)) return 85;
  if (/leak|damage|estimate/i.test(text)) return 70;
  return 50;
}

module.exports = async function scrapeCraigslist() {
  const leads = [];

  for (const r of regions) {
    for (const kw of keywords) {
      const url = `${r.domain}/search/bbb?query=${encodeURIComponent(kw)}`;

      try {
        const res = await fetch(url, {
          headers: { "User-Agent": "lead-engine" },
          timeout: 15000
        });

        const html = await res.text();
        const $ = cheerio.load(html);

        $(".result-row").each((_, el) => {
          const title = $(el).find(".result-title").text();
          const link = $(el).find(".result-title").attr("href");
          const time = $(el).find("time").attr("datetime");

          if (!title || !link) return;

          const ageDays = time
            ? (Date.now() - new Date(time).getTime()) / 86400000
            : 0;

          if (ageDays > 7) return;

          if (!keywords.some(k => title.toLowerCase().includes(k))) return;

          leads.push({
            source: "craigslist",
            type: "seeker",
            city: r.city,
            category: "roofing",
            description: title.slice(0, 500),
            urgency: urgency(title),
            url: link
          });
        });

      } catch (err) {
        console.error(`[Craigslist] ${r.city} (${kw}) skipped: ${err.message}`);
      }
    }
  }

  return leads;
};
