module.exports = function regionForCity(city) {
  city = city.toLowerCase();

  if (city.includes("dallas")) return "dallas";
  if (city.includes("fort worth")) return "dallas";
  if (city.includes("houston")) return "houston";
  if (city.includes("austin")) return "austin";
  if (city.includes("san antonio")) return "sanantonio";

  if (city.includes("phoenix")) return "phoenix";
  if (city.includes("tampa")) return "tampa";
  if (city.includes("orlando")) return "orlando";
  if (city.includes("atlanta")) return "atlanta";
  if (city.includes("charlotte")) return "charlotte";

  return null;
};
