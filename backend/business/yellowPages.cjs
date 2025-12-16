const fetch = require("node-fetch");

module.exports = async function yellowPages(category, city) {
    console.log("[YP] Fetching:", category, city);

    const query = category.replace(/\s+/g, "-").toLowerCase();
    const citySlug = city.replace(/\s+/g, "-").toLowerCase();

    const url = `https://www.yellowpages.com/search?search_terms=${query}&geo_location_terms=${citySlug}`;

    try {
        const res = await fetch(url);
        const html = await res.text();

        const results = [];
        const blockRegex = /<div class="result">([\s\S]*?)<\/div>\s*<\/div>/g;

        let match;
        while ((match = blockRegex.exec(html)) !== null) {
            const chunk = match[1];

            const name = chunk.match(/business-name[^>]*>([^<]+)/)?.[1] || "";
            const phone = chunk.match(/<div class="phones[^"]*">([^<]+)/)?.[1] || "";
            const website = chunk.match(/href="(http[^"]+)"/)?.[1] || "";
            const address = chunk.match(/street-address">([^<]+)/)?.[1] || "";

            if (!name) continue;

            results.push({
                source: "yellowpages",
                business_name: name,
                phone,
                website,
                address,
                city,
                category,
                scraped_at: new Date().toISOString()
            });
        }

        console.log("[YP] Matches:", results.length);
        return results;

    } catch (err) {
        console.log("[YP] Error:", err.message);
        return [];
    }
};
