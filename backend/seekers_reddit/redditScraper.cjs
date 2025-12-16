const axios = require("axios");
const config = require("./redditConfig.cjs");
const keywords = require("./redditKeywords.cjs");

const headers = {
  "User-Agent": config.userAgent
};

function score(text) {
  return keywords.reduce((s, k) =>
    text.toLowerCase().includes(k) ? s + 1 : s, 0
  );
}

module.exports = async function scrapeReddit(city, category) {
  const results = [];

  for (const sub of config.subreddits) {
    const url = `https://www.reddit.com/r/${sub}/new.json?limit=${config.limitPerSub}`;

    try {
      const res = await axios.get(url, { headers });
      const posts = res.data.data.children;

      for (const p of posts) {
        const text = `${p.data.title} ${p.data.selftext || ""}`;
        const s = score(text);

        if (s >= 2 && text.toLowerCase().includes(category.split(" ")[0])) {
          results.push({
            source: "reddit",
            platform: `r/${sub}`,
            category,
            city,
            content: text.slice(0, 1000),
            url: `https://reddit.com${p.data.permalink}`,
            score: s
          });
        }
      }
    } catch (e) {
      console.warn(`Reddit error ${sub}:`, e.message);
    }
  }

  return results;
};
