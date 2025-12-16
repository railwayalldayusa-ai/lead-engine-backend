const axios = require("axios");
const saveSeeker = require("../saveSeeker.cjs");

module.exports = async function scrapeReddit(category, city) {
  const q = `${category} ${city}`;
  const url = `https://www.reddit.com/search.json?q=${encodeURIComponent(q)}&limit=25`;

  const res = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122.0.0.0 Safari/537.36",
      "Accept": "application/json,text/plain,*/*",
      "Accept-Language": "en-US,en;q=0.9"
    },
    timeout: 15000
  });

  const posts = res.data?.data?.children || [];

  for (const p of posts) {
    await saveSeeker({
      source: "reddit",
      category,
      city,
      url: "https://reddit.com" + p.data.permalink
    });
  }

  return posts.length;
};
