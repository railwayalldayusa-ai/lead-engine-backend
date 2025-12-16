const { chromium } = require("playwright");

let browser = null;

module.exports = {
    async getBrowser() {
        if (!browser) {
            browser = await chromium.launch({
                headless: true,
                args: ["--no-sandbox", "--disable-setuid-sandbox"]
            });
        }
        return browser;
    },

    async newPage() {
        const b = await this.getBrowser();
        return await b.newPage();
    }
};
