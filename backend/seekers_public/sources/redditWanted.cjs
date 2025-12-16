const axios = require("axios");
const saveSeeker = require("../saveSeeker.cjs");

module.exports = async function scrapeReddit(category, city) {
  const query = encodeURIComponent(`need ${category} ${city}`);
  const url = `https://www.reddit.com/search.json?q=${query}&sort=new&limit=25`;

  let res;
  try {
    res = await axios.get(url, {
      headers: {
        "User-Agent": "lead-engine/1.0",
        "Accept": "application/json"
      },
      timeout: 15000
    });
  } catch (e) {
    console.log("Reddit blocked — skipping:", city, category);
    return 0;
  }

  if (!res.data || !res.data.data) return 0;

  let count = 0;
  for (const post of res.data.data.children) {
    if (!post.data || !post.data.permalink) continue;

    await saveSeeker({
      source: "reddit_homeowner",
      category,
      city,
      url: `https://reddit.com${post.data.permalink}`,
      intent: 70
    });
    count++;
  }

  return count;
};
