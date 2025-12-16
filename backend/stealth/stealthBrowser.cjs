/**
 * stealthBrowser.cjs
 * ---------------------------------------------------------
 * Headless browser with stealth, human behavior simulation,
 * fingerprint randomization, rotating user agents, and
 * anti-detection signals removed.
 */

const { chromium } = require("playwright");

const UA_LIST = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/119.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/118.0.0.0 Safari/537.36"
];

function randomDelay(min = 50, max = 250) {
    return new Promise(res => setTimeout(res, Math.random() * (max - min) + min));
}

module.exports.launchStealth = async function () {
    const browser = await chromium.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-blink-features=AutomationControlled"]
    });

    const context = await browser.newContext({
        userAgent: UA_LIST[Math.floor(Math.random() * UA_LIST.length)],
        viewport: { width: 1280, height: 800 }
    });

    const page = await context.newPage();

    // Remove detection fingerprints
    await page.addInitScript(() => {
        Object.defineProperty(navigator, "webdriver", { get: () => false });
    });

    // Simulate realistic actions
    page.simulateHuman = async () => {
        for (let i = 0; i < 5; i++) {
            await page.mouse.move(
                Math.random() * 1200,
                Math.random() * 700,
                { steps: 5 }
            );
            await randomDelay();
        }
        await page.mouse.wheel(0, Math.random() * 200);
        await randomDelay(300, 800);
    };

    return { browser, context, page };
};
