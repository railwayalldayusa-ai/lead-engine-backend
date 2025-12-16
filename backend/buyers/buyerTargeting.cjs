function normalizeList(value) {
  if (!value) return null;

  return value
    .split(/[,|]/)
    .map(v => v.trim().toLowerCase())
    .filter(Boolean);
}

module.exports = function buyerMatchesLead(buyer, lead) {
  const buyerCategories = normalizeList(buyer.categories);
  const buyerCities = normalizeList(buyer.cities);

  const leadCategory = lead.category.toLowerCase();
  const leadCity = lead.city.toLowerCase();

  if (buyerCategories && !buyerCategories.includes(leadCategory)) {
    return false;
  }

  if (buyerCities && !buyerCities.includes(leadCity)) {
    return false;
  }

  return true;
};
