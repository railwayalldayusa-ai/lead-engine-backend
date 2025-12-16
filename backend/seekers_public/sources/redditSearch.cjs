const axios = require("axios");
const saveSeeker = require("../saveSeeker.cjs");
const agents = require("../utils/userAgents.cjs");

module.exports = async function scrape(category, city) {
  const query = `"need ${category}" "${city}"`;
  const url =
    `https://www.reddit.com/search.json?q=${encodeURIComponent(query)}&limit=25&sort=new`;

  const res = await axios.get(url, {
    headers: {
      "User-Agent": agents[Math.floor(Math.random() * agents.length)]
    },
    timeout: 15000
  });

  const posts = res.data?.data?.children || [];
  let count = 0;

  for (const p of posts) {
    if (!p.data?.permalink) continue;

    await saveSeeker({
      source: "reddit",
      category,
      city,
      url: "https://reddit.com" + p.data.permalink
    });

    count++;
  }

  return count;
};
