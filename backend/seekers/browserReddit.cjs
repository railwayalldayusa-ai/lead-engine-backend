const { launchStealth } = require("../stealth/stealthEngine.cjs");

module.exports.seekRedditBrowser = async function (keyword, city) {
    const { browser, page } = await launchStealth();
    const url = `https://www.reddit.com/r/Roofing/search?q=${encodeURIComponent(keyword)}&sort=new`;

    const results = [];

    try {
        await page.goto(url, { timeout: 30000 });
        await page.humanize();

        const posts = await page.$$eval("a[href*='/r/Roofing/comments']", els =>
            els.map(el => ({
                title: el.innerText.trim(),
                url: el.href
            }))
        );

        for (const p of posts) {
            results.push({
                source: "reddit-browser",
                ...p,
                city
            });
        }
    } catch (err) {
        console.log("[Reddit Browser ERROR]:", err.message);
    }

    await browser.close();
    return results;
};
