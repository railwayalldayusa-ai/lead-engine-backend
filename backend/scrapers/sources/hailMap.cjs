/**
 * HAIL MAP SCRAPER
 * ---------------------------------------------------------
 * Pulls hail-impact polygons from API sources (free tier).
 * Converts hail-path polygons ? ZIP codes ? storm-intent
 * roofing leads that sell for $50–$200 each.
 *
 * This connects directly to stormLeadProcessor.
 */

const axios = require("axios");

/**
 * FREE DATA SOURCE #1 — NOAA Severe Storm Reports
 * Example hail report endpoint:
 * https://www.spc.noaa.gov/climo/reports/today_hail.json
 */

async function fetchNOAAHail() {
    try {
        const url = "https://www.spc.noaa.gov/climo/reports/today_hail.json";
        const { data } = await axios.get(url);

        const hailReports = data?.reports ?? [];

        return hailReports.map(r => ({
            source: "NOAA",
            city: r.location || null,
            state: r.st || null,
            size: r.mag,           // hail size (inches)
            lat: r.lat,
            lon: r.lon,
            description: `Hail storm report: ${r.mag} inches`,
        }));
    } catch (err) {
        console.log("NOAA ERROR:", err.message);
        return [];
    }
}

/**
 * FREE DATA SOURCE #2 — Open-Meteo Hail API
 * (hail probability + intensity)
 */

async function fetchOpenMeteoHail(city) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=33.1976&longitude=-96.6153&hail=true`;
        const { data } = await axios.get(url);

        if (!data?.hail) return [];

        return [{
            source: "OpenMeteo",
            city,
            state: "TX",
            size: data.hail["surface_hail"] ?? 0,
            lat: 33.1976,
            lon: -96.6153,
            description: "Hail probability detected from OpenMeteo"
        }];
    } catch (err) {
        console.log("OPEN METEO ERROR:", err.message);
        return [];
    }
}

/**
 * ZIP LOOKUP FROM COORDINATES
 * - Converts storm points ? ZIP codes
 */
async function zipFromCoords(lat, lon) {
    try {
        const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
        const { data } = await axios.get(url);

        return data.postcode ?? null;
    } catch {
        return null;
    }
}

/**
 * MAIN HAIL SCRAPER
 */
module.exports = async function hailMapScraper(city = "Dallas") {
    console.log("? Fetching hail storm data...");

    const noaa = await fetchNOAAHail();
    const om = await fetchOpenMeteoHail(city);

    const combined = [...noaa, ...om];

    const formatted = [];

    for (const h of combined) {
        const zip = await zipFromCoords(h.lat, h.lon);

        formatted.push({
            source: h.source,
            title: "Hail Storm Roofing Lead",
            description: `${h.description}. Hail size: ${h.size} inches.`,
            city: h.city,
            state: h.state,
            zipcode: zip,
            lat: h.lat,
            lon: h.lon,
            keyword: "hail-damage"
        });
    }

    console.log(`? Hail Scraper: ${formatted.length} leads found.`);
    return formatted;
};
