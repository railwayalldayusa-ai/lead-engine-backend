const axios = require("axios");
const saveSeeker = require("../saveSeeker.cjs");

const SUBS = [
  "homeowners",
  "homeimprovement",
  "DIY"
];

module.exports = async function scrapeRedditHomeowners(category, city) {
  let count = 0;

  for (const sub of SUBS) {
    const q = `${category} ${city}`;
    const url =
      `https://www.reddit.com/r/${sub}/search.json?q=` +
      encodeURIComponent(q) +
      "&restrict_sr=1&limit=10";

    try {
      const res = await axios.get(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122.0.0.0 Safari/537.36",
          "Accept": "application/json"
        },
        timeout: 15000
      });

      const posts = res.data?.data?.children || [];

      for (const p of posts) {
        await saveSeeker({
          source: "reddit_homeowners",
          category,
          city,
          url: "https://reddit.com" + p.data.permalink
        });
        count++;
      }
    } catch (_) {}
  }

  return count;
};
