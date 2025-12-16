const axios = require("axios");
const saveSeeker = require("../saveSeeker.cjs");
const agents = require("../utils/userAgents.cjs");

module.exports = async function scrape(category, city) {
  const q = `"looking for ${category}" "${city}"`;
  const url =
    `https://duckduckgo.com/html/?q=${encodeURIComponent(q)}`;

  const res = await axios.get(url, {
    headers: {
      "User-Agent": agents[Math.floor(Math.random() * agents.length)]
    },
    timeout: 15000
  });

  const links = [...res.data.matchAll(/href="(https?:\/\/[^"]+)"/g)]
    .map(m => m[1])
    .slice(0, 20);

  for (const link of links) {
    await saveSeeker({
      source: "search_intent",
      category,
      city,
      url: link
    });
  }

  return links.length;
};
