const axios = require("axios");

module.exports = async function qaScraper(keyword) {
    const urls = [
        "https://stackoverflowquestions.com/?q=" + keyword,
        "https://www.quora.com/search?q=" + keyword.replace(/ /g, "+")
    ];

    const results = [];

    for (const link of urls) {
        try {
            const res = await axios.get(link);
            results.push({
                source: "qa",
                text: res.data.slice(0, 500),
                url: link
            });
        } catch {}
    }

    return results;
};
