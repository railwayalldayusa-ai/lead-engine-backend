const { chromium } = require("playwright");
const db = require("../db/database.cjs");

module.exports = async function scrapeGoogleLeads({ city, category }) {
  console.log(`?? Google scrape (DIRECT): ${category} | ${city}`);

  const browser = await chromium.launch({
    headless: true,
    args: ["--disable-blink-features=AutomationControlled"]
  });

  const page = await browser.newPage({
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
  });

  const query = encodeURIComponent(`${category} ${city}`);
  const url = `https://www.google.com/maps/search/${query}`;

  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });

    await page.waitForSelector(".Nv2PK", { timeout: 30000 });

    for (let i = 0; i < 6; i++) {
      await page.mouse.wheel(0, 3000);
      await page.waitForTimeout(1500);
    }

    const places = await page.$$eval(".Nv2PK", cards =>
      cards.slice(0, 15).map(card => {
        return (
          card.querySelector(".qBF1Pd")?.innerText ||
          card.querySelector(".fontHeadlineSmall")?.innerText ||
          ""
        ).trim();
      })
    );

    let inserted = 0;

    for (const name of places) {
      if (!name) continue;

      await db.run(
        "INSERT INTO leads (city, category, source, description) VALUES (?, ?, ?, ?)",
        [city, category, "google", name]
      );

      inserted++;
    }

    console.log(`? ${category} | ${city} ? ${inserted} leads`);
    return inserted;
  } catch (err) {
    console.warn(`? Google scrape failed ${city}: ${err.message}`);
    return 0;
  } finally {
    await browser.close();
  }
};
