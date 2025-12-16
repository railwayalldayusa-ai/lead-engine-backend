module.exports = function normalize(lead) {
  return {
    source: lead.source,
    type: "seeker",
    city: lead.city || "Unknown",
    category: "roofing",
    description: lead.description,
    urgency: lead.urgency || 40,
    url: lead.url,
    locked: 0,
    price_cents: 2500,
    currency: "usd"
  };
};
