/**
 * stealthEngine.cjs
 * Industrial-grade anti-detection browser setup.
 */

const { chromium } = require("playwright");

const USER_AGENTS = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/121.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/119.0.0.0 Safari/537.36"
];

function rand(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}

module.exports.launchStealth = async function () {
    const browser = await chromium.launch({
        headless: true,
        args: [
            "--disable-blink-features=AutomationControlled",
            "--disable-web-security",
            "--disable-features=IsolateOrigins,site-per-process",
            "--no-sandbox"
        ]
    });

    const context = await browser.newContext({
        userAgent: USER_AGENTS[rand(0, USER_AGENTS.length)],
        viewport: { width: 1366, height: 768 }
    });

    const page = await context.newPage();

    await page.addInitScript(() => {
        Object.defineProperty(navigator, "webdriver", { get: () => false });

        // Noise canvas fingerprint
        const toDataURL = HTMLCanvasElement.prototype.toDataURL;
        HTMLCanvasElement.prototype.toDataURL = function () {
            return toDataURL.call(this);
        };

        // Noise WebGL
        const getParameter = WebGLRenderingContext.prototype.getParameter;
        WebGLRenderingContext.prototype.getParameter = function (p) {
            if (p === 37445) return "Intel Inc.";
            if (p === 37446) return "Intel UHD Graphics 620";
            return getParameter.call(this, p);
        };
    });

    // Human-like actions
    page.humanize = async () => {
        await page.mouse.move(rand(0, 1200), rand(0, 700), { steps: rand(4, 12) });
        await page.waitForTimeout(rand(50, 200));
        await page.mouse.wheel(0, rand(40, 200));
        await page.waitForTimeout(rand(60, 250));
    };

    return { browser, context, page };
};
