const axios = require("axios");

module.exports = async function yellowpages(city, keyword) {
    console.log("?? YellowPages Search:", city, keyword);
    const url = `https://www.yellowpages.com/search?search_terms=${encodeURIComponent(keyword)}&geo_location_terms=${encodeURIComponent(city)}`;

    try {
        const r = await axios.get(url, { headers: { "User-Agent": "Mozilla/5.0" } });
        const names = [...r.data.matchAll(/class="business-name".*?>(.*?)<\/a>/g)];

        return names.map(n => ({
            source: "yellowpages",
            title: n[1] || "",
            description: "",
            city,
            url: "https://www.yellowpages.com",
            contact_email: "",
            phone: ""
        }));
    } catch (e) {
        console.log("? YP ERROR:", e.message);
        return [];
    }
};
