const { launchStealth } = require("../stealth/stealthEngine.cjs");

module.exports.seekCraigslistBrowser = async function (keyword, city) {
    const { browser, page } = await launchStealth();
    const url = `https://dallas.craigslist.org/search/sss?query=${encodeURIComponent(keyword)}`;

    const leads = [];

    try {
        await page.goto(url, { timeout: 30000 });
        await page.humanize();

        const items = await page.$$eval(".result-row", els =>
            els.map(el => ({
                title: el.querySelector(".result-title")?.innerText.trim() || "",
                link: el.querySelector(".result-title")?.href || ""
            }))
        );

        for (const item of items) {
            leads.push({
                source: "craigslist-browser",
                ...item,
                city
            });
        }
    } catch (err) {
        console.log("[Craigslist Browser ERROR]:", err.message);
    }

    await browser.close();
    return leads;
};
