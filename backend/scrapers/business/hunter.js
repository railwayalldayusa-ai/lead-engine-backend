const fetch = require("node-fetch");
const { HUNTER_API_KEY } = require("../../config/env");
const { withRetry } = require("../../utils/retry");

async function enrichDomain(domain) {
    if (!domain) return null;

    const url = \`https://api.hunter.io/v2/domain-search?domain=\${domain}&api_key=\${HUNTER_API_KEY}\`;

    return await withRetry(async () => {
        const res = await fetch(url);
        const data = await res.json();

        if (!data.data) return null;

        return {
            emails: data.data.emails?.map(e => e.value) || [],
            org: data.data.organization || "",
            phone: data.data.phone_number || ""
        };
    }, "HunterEnrichment", 3);
}

module.exports = enrichDomain;
