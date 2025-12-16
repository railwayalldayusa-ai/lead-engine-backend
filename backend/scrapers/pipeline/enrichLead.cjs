/**
 * ENRICH LEAD
 * -------------------------------------------------
 * Adds:
 *   - harvested contacts
 *   - domain/URL extraction
 *   - business name signals
 */

const contactHarvester = require("../harvester/contactHarvester.cjs");
const domainHarvester = require("../harvester/domainHarvester.cjs");
const businessHarvester = require("../harvester/businessHarvester.cjs");

module.exports = function enrichLead(lead) {
    const text = `
        ${lead.title || ""}
        ${lead.description || ""}
        ${lead.url || ""}
    `.trim();

    const contacts = contactHarvester(text);
    const domains = domainHarvester(text);
    const bizNames = businessHarvester(text);

    return {
        ...lead,
        emails: [...new Set([...(lead.emails || []), ...contacts.emails])],
        phones: [...new Set([...(lead.phones || []), ...contacts.phones])],
        urls: [...new Set([...(domains || []), lead.url].filter(Boolean))],
        business_names: bizNames
    };
};
