module.exports.validateScrapeRequest = function(city, category) {
    if (!city || typeof city !== "string") return "City is required";
    if (!category || typeof category !== "string") return "Category is required";
    return null;
};
