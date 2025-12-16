const { chromium } = require("playwright");
const groups = require("./facebook.groups.cjs");
const keywords = require("./facebook.keywords.cjs");

function urgency(text) {
  if (/hail|storm|insurance|claim/i.test(text)) return 95;
  if (/leak|damage|repair/i.test(text)) return 80;
  return 60;
}

module.exports = async function scrapeFacebook() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  });
  const page = await context.newPage();

  const leads = [];

  for (const g of groups) {
    try {
      await page.goto(g.url, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.waitForTimeout(4000);

      const posts = await page.$$eval(
        "div[role='article']",
        nodes => nodes.slice(0, 15).map(n => n.innerText)
      );

      for (const text of posts) {
        const lower = text.toLowerCase();
        if (!keywords.some(k => lower.includes(k))) continue;

        leads.push({
          source: "facebook",
          type: "seeker",
          city: g.city,
          category: "roofing",
          description: text.slice(0, 500),
          urgency: urgency(text),
          url: g.url
        });
      }

    } catch (err) {
      console.error(`[Facebook] Skipped ${g.url}: ${err.message}`);
    }
  }

  await browser.close();
  return leads;
};
