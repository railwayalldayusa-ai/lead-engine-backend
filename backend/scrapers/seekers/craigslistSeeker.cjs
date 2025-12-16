const { chromium } = require("playwright");

const REGION_MAP = {
  "Dallas TX": "dallas",
  "Plano TX": "dallas",
  "Frisco TX": "dallas",
  "McKinney TX": "dallas",
  "Allen TX": "dallas",
  "Richardson TX": "dallas",
  "Garland TX": "dallas",
  "Irving TX": "dallas",
  "Fort Worth TX": "fortworth",
  "Arlington TX": "fortworth",
  "Houston TX": "houston",
  "Austin TX": "austin",
  "San Antonio TX": "sanantonio",
  "Los Angeles CA": "losangeles",
  "San Diego CA": "sandiego",
  "San Jose CA": "sfbay",
  "San Francisco CA": "sfbay"
};

async function runCraigslistSeekers({ city, state, category }) {
  if (!city || !state || !category) {
    throw new Error("Craigslist seeker requires city, state, category");
  }

  const key = `${city} ${state}`;
  const region = REGION_MAP[key];

  if (!region) {
    console.warn(`? No Craigslist region for: ${key}`);
    return [];
  }

  const url = `https://${region}.craigslist.org/search/sss?query=${encodeURIComponent(
    category
  )}`;

  console.log(`?? Craigslist search: ${key} ? ${region}`);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });

    const posts = await page.$$eval("li.result-row", rows =>
      rows.slice(0, 10).map(r => ({
        title: r.querySelector(".result-title")?.innerText || "",
        url: r.querySelector(".result-title")?.href || ""
      }))
    );

    console.log(`? ${key}: ${posts.length} seeker posts`);
    return posts;
  } catch (err) {
    console.warn(`? Craigslist error ${key}: ${err.message}`);
    return [];
  } finally {
    await browser.close();
  }
}

module.exports = runCraigslistSeekers;
