const axios = require("axios");
const saveSeeker = require("../saveSeeker.cjs");

function citySub(city) {
  if (city.includes("Dallas")) return "Dallas";
  if (city.includes("Houston")) return "Houston";
  if (city.includes("Austin")) return "Austin";
  if (city.includes("San Antonio")) return "sanantonio";
  if (city.includes("Fort Worth")) return "FortWorth";
  return null;
}

module.exports = async function scrapeCitySubs(category, city) {
  const sub = citySub(city);
  if (!sub) return 0;

  const url =
    `https://www.reddit.com/r/${sub}/search.json?q=` +
    encodeURIComponent(category) +
    "&limit=10";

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
        source: "reddit_city",
        category,
        city,
        url: "https://reddit.com" + p.data.permalink
      });
    }

    return posts.length;
  } catch (_) {
    return 0;
  }
};
