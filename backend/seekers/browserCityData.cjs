const { launchStealth } = require("../stealth/stealthEngine.cjs");

module.exports.seekCityDataBrowser = async function (keyword, city) {
    const { browser, page } = await launchStealth();
    const final = [];

    try {
        for (let p = 1; p <= 3; p++) {
            const url = `https://www.city-data.com/forum/search.php?query=${keyword}&page=${p}`;
            await page.goto(url, { timeout: 30000 });
            await page.humanize();

            const results = await page.$$eval("a", els =>
                els
                    .filter(el => el.innerText.length > 20)
                    .map(el => ({
                        title: el.innerText.trim(),
                        url: el.href
                    }))
            );

            results.forEach(r => final.push({ source: "citydata-browser", ...r, city }));
        }
    } catch (err) {
        console.log("[CityData Browser ERROR]:", err.message);
    }

    await browser.close();
    return final;
};
