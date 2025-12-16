const { proxyFetch } = require("../proxy/proxyFetch.cjs");
const cheerio = require("cheerio");

module.exports.seekCityData = async function (keyword, city) {
    const base = "https://www.city-data.com/forum/search.php";
    const combined = [];

    for (let page = 1; page <= 5; page++) {
        const url = `${base}?query=${encodeURIComponent(keyword)}&page=${page}`;

        try {
            const res = await proxyFetch(url);
            const html = await res.text();

            const $ = cheerio.load(html);

            $("a").each((i, el) => {
                const text = $(el).text().trim();
                if (text.length > 20 && text.toLowerCase().includes(keyword.toLowerCase())) {
                    combined.push({
                        source: "citydata",
                        title: text,
                        url: $(el).attr("href"),
                        city
                    });
                }
            });
        } catch (err) {
            console.log(`[CityData ERROR page ${page}]:`, err.message);
        }
    }

    return combined;
};
