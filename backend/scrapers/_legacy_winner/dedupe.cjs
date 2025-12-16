module.exports = function dedupe(input) {
  if (!input) return [];

  // Normalize common return shapes
  let leads =
    Array.isArray(input) ? input :
    Array.isArray(input.data) ? input.data :
    Array.isArray(input.results) ? input.results :
    [];

  const seen = new Set();

  return leads.filter(l => {
    const key = (l.url || l.title || JSON.stringify(l)).toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};
