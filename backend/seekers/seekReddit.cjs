const { proxyFetch } = require("../proxy/proxyFetch.cjs");
const cheerio = require("cheerio");

module.exports.seekReddit = async function (keyword, city) {
    const url = `https://www.reddit.com/r/Roofing/search?q=${encodeURIComponent(keyword)}&restrict_sr=on&sort=new`;

    try {
        const res = await proxyFetch(url);
        const html = await res.text();
        const $ = cheerio.load(html);

        const posts = [];
        $("a[href*='/r/Roofing/comments']").each((i, el) => {
            posts.push({
                source: "reddit",
                title: $(el).text().trim(),
                url: "https://www.reddit.com" + $(el).attr("href"),
                city,
            });
        });

        return posts;
    } catch (err) {
        console.log("[Reddit ERROR]:", err.message);
        return [];
    }
};
