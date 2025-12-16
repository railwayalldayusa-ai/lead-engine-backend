const axios = require("axios");
const saveSeeker = require("../saveSeeker.cjs");
const agents = require("../utils/userAgents.cjs");

function region(city) {
  if (city.includes("Dallas")) return "dallas";
  if (city.includes("Fort Worth")) return "dallas";
  if (city.includes("Houston")) return "houston";
  if (city.includes("Austin")) return "austin";
  if (city.includes("San Antonio")) return "sanantonio";
  if (city.includes("Phoenix")) return "phoenix";
  return null;
}

module.exports = async function scrape(category, city) {
  const r = region(city);
  if (!r) return 0;

  const url =
    `https://${r}.craigslist.org/search/wtg?query=` +
    encodeURIComponent(category);

  const res = await axios.get(url, {
    headers: {
      "User-Agent": agents[Math.floor(Math.random() * agents.length)]
    },
    timeout: 20000
  });

  const links = [...res.data.matchAll(/href="(https:\/\/[^"]+)"/g)]
    .map(m => m[1])
    .slice(0, 30);

  for (const link of links) {
    await saveSeeker({
      source: "craigslist_wanted",
      category,
      city,
      url: link
    });
  }

  return links.length;
};
