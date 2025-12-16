const fetch = require("node-fetch");

function scoreUrgency(text) {
  let score = 10;
  const t = text.toLowerCase();

  if (t.includes("urgent") || t.includes("asap")) score += 30;
  if (t.includes("hail") || t.includes("storm")) score += 20;
  if (t.includes("leak") || t.includes("damage")) score += 15;
  if (t.includes("insurance")) score += 10;

  return Math.min(score, 100);
}

async function scrape({ subreddit, keyword, city, limit }) {
  const q = encodeURIComponent(`${keyword} ${city}`);
  const url = `https://www.reddit.com/r/${subreddit}/search.json?q=${q}&restrict_sr=1&sort=new&limit=${limit}`;

  const res = await fetch(url, {
    headers: { "User-Agent": "lead-engine/1.0" }
  });

  if (!res.ok) return [];

  const json = await res.json();
  if (!json.data || !json.data.children) return [];

  return json.data.children.map(p => ({
    source: "reddit",
    city,
    category: "roofing",
    type: "seeker",
    description: p.data.title + " " + (p.data.selftext || ""),
    urgency: scoreUrgency(p.data.title + " " + p.data.selftext),
    url: `https://reddit.com${p.data.permalink}`
  }));
}

module.exports = { scrape };
