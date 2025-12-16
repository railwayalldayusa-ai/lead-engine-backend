const axios = require("axios");
const saveSeeker = require("../saveSeeker.cjs");

function region(city) {
  if (city.includes("Dallas")) return "dallas";
  if (city.includes("Fort Worth")) return "dallas";
  if (city.includes("Houston")) return "houston";
  if (city.includes("Austin")) return "austin";
  if (city.includes("San Antonio")) return "sanantonio";
  return null;
}

module.exports = async function scrapeCraigslist(category, city) {
  const r = region(city);
  if (!r) return 0;

  const url = `https://${r}.craigslist.org/search/sss?query=${encodeURIComponent(category)}`;

  const res = await axios.get(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    timeout: 15000
  });

  const links = [...res.data.matchAll(/href="(https:\/\/[^"]+)"/g)]
    .map(m => m[1])
    .slice(0, 25);

  for (const link of links) {
    await saveSeeker({
      source: "craigslist",
      category,
      city,
      url: link
    });
  }

  return links.length;
};
