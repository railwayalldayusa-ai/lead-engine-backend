/**
 * stormNOAA.cjs
 * -------------------------------------------------------------------
 * Fetches NOAA weather alerts (hail, severe thunderstorm, tornado).
 * Returns structured alert objects for your AI pipeline.
 */

const fetch = require("node-fetch");

module.exports = async function fetchNOAAAlerts(stateCode = "TX") {
    try {
        const url = `https://api.weather.gov/alerts/active?area=${stateCode}`;

        const res = await fetch(url, {
            headers: { "User-Agent": "LeadEngine/1.0 (contact@leadengine.ai)" }
        });

        const data = await res.json();
        if (!data.features) return [];

        const alerts = data.features.map(f => ({
            id: f.id,
            event: f.properties.event,
            severity: f.properties.severity,
            certainty: f.properties.certainty,
            urgency: f.properties.urgency,
            effective: f.properties.effective,
            expires: f.properties.expires,
            headline: f.properties.headline,
            desc: f.properties.description,
            areas: f.properties.areaDesc
        }));

        return alerts;

    } catch (err) {
        console.log("❌ NOAA ERROR:", err.message);
        return [];
    }
};
