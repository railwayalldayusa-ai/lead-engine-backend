const axios = require("axios");

module.exports = async function scrapeYP(keyword, city) {
    console.log("YP SCRAPER:", keyword, city);

    const url = `https://www.yellowpages.com/search?search_terms=${encodeURIComponent(keyword)}&geo_location_terms=${encodeURIComponent(city)}`;

    try {
        const { data: html } = await axios.get(url);

        const matches = [...html.matchAll(/class="business-name".*?href="(.*?)".*?>(.*?)<\/a>/g)];

        const results = matches.map(m => ({
            source: "yellowpages",
            title: m[2].replace(/<.*?>/g, "") || "",
            description: "",
            city,
            url: "https://www.yellowpages.com" + m[1],
            keyword,
            scraped_at: new Date().toISOString()
        }));

        return results;

    } catch (err) {
        console.log("YELLOWPAGES SCRAPER ERROR:", err.message);
        return [];
    }
};
