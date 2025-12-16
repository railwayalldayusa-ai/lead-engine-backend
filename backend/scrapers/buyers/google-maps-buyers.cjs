/**
 * scrapers/buyers/google-maps-buyers.cjs
 * -------------------------------------
 * REAL buyer acquisition (NO API)
 * Scrapes Google Maps for roofing contractors
 */

const { chromium } = require("playwright");
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("db/leads.db");

const cities = [
  "Dallas TX",
  "Fort Worth TX",
  "Plano TX",
  "McKinney TX",
  "Frisco TX"
];

async function run() {
  console.log("[BUYERS] Google Maps scrape starting…");

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  let inserted = 0;

  for (const city of cities) {
    const url = `https://www.google.com/maps/search/roofing+contractor+${encodeURIComponent(city)}`;
    await page.goto(url, { timeout: 60000 });
    await page.waitForTimeout(6000);

    const cards = await page.$$('[role="article"]');

    for (const card of cards) {
      try {
        await card.click();
        await page.waitForTimeout(3000);

        const name = await page.$eval("h1", el => el.innerText).catch(() => null);
        const website = await page.$eval('a[data-item-id="authority"]', el => el.href).catch(() => null);

        if (!name || !website) continue;

        const domain = website.replace(/^https?:\/\//, "").split("/")[0];
        const email = `info@${domain}`;

        db.run(
          `INSERT OR IGNORE INTO buyers
           (business_name, email, city, source)
           VALUES (?, ?, ?, ?)`,
          [name, email, city, "google_maps"]
        );

        inserted++;
      } catch {}
    }

    console.log(`[BUYERS] ${city} processed`);
  }

  await browser.close();
  console.log("[BUYERS] Inserted", inserted);
  db.close();
}

run();
