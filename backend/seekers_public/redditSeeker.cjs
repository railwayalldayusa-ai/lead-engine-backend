const axios = require("axios");

module.exports = async function reddit(city, category) {
  const q = encodeURIComponent(`${category} ${city}`);
  const url = `https://www.reddit.com/search.json?q=${q}&sort=new&limit=25`;

  const res = await axios.get(url, {
    headers: { "User-Agent": "lead-engine/1.0" },
    timeout: 15000
  });

  return res.data.data.children.map(p => ({
    source: "reddit",
    platform: p.data.subreddit,
    category,
    city,
    content: p.data.title,
    url: `https://reddit.com${p.data.permalink}`
  }));
};
