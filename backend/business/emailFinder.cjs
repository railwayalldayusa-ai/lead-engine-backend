const fetch = require("node-fetch");

const patterns = [
    "{first}@{domain}",
    "{first}.{last}@{domain}",
    "{first}{last}@{domain}",
    "{first}_{last}@{domain}",
    "{first[0]}{last}@{domain}"
];

module.exports = async function emailFinder(businessName, website) {
    if (!website || !website.includes(".")) return [];

    const domain = website.replace(/^https?:\/\//, "").replace(/\/.*/, "");

    const parts = businessName.split(" ");
    const first = parts[0].toLowerCase();
    const last = (parts[1] || "").toLowerCase();

    const emails = new Set();

    // Pattern prediction
    for (const p of patterns) {
        const email = p
            .replace("{first}", first)
            .replace("{last}", last)
            .replace("{domain}", domain)
            .replace("{first[0]}", first[0] || "");

        emails.add(email);
    }

    // Try to scrape contact page
    try {
        const res = await fetch(website);
        const html = await res.text();

        const found = html.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
        if (found) found.forEach(e => emails.add(e));
    } catch {}

    return [...emails];
};
