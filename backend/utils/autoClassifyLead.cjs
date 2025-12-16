"use strict";

/**
 * Automatically classify lead type
 */

module.exports = function classifyLead(lead) {
  if (
    lead.source === "google" ||
    lead.url ||
    lead.phones ||
    /roof|roofing|construction|llc|inc/i.test(lead.title || "")
  ) {
    return "business";
  }
  return "seeker";
};
