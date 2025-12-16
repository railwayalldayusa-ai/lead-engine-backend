const axios = require("axios");
const cheerio = require("cheerio");

module.exports = async function craigslist(city, region, category) {
  const q = category.split(" ")[0];
  const url = `https://${region}.craigslist.org/search/sss?query=${encodeURIComponent(q)}&sort=date`;

  const res = await axios.get(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    timeout: 15000
  });

  const $ = cheerio.load(res.data);
  const results = [];

  $(".result-row").each((_, el) => {
    const title = $(el).find(".result-title").text();
    if (!title) return;

    results.push({
      source: "craigslist",
      platform: region,
      category,
      city,
      content: title,
      url: $(el).find(".result-title").attr("href")
    });
  });

  return results;
};
