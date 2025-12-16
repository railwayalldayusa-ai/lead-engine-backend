/**
 * PIPELINE ROUTER
 * -----------------------------------------------------------
 * FULL WORKFLOW:
 *   1. Normalize
 *   2. Enrich (contacts, business, domains)
 *   3. Score (urgency, signals, credibility)
 *   4. Integrity checks (fraud + banned content)
 *   5. Return final lead object
 */

const normalize = require("./normalizeLead.cjs");
const enrich = require("./enrichLead.cjs");
const score = require("./scoreLead.cjs");
const contentFilter = require("../integrity/contentFilter.cjs");
const fraudCheck = require("../integrity/fraudCheck.cjs");

module.exports = function pipelineRouter(rawLead) {
    // Step 1: normalize shape
    let lead = normalize(rawLead);

    // Step 2: enrich
    lead = enrich(lead);

    // Step 3: score
    lead = score(lead);

    // Step 4: content integrity
    if (!contentFilter(lead)) return null;
    if (!fraudCheck(lead)) return null;

    return lead;
};
