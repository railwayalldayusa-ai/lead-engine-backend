/**
 * aiScore.cjs
 * ---------------------------------------------------------
 * Generates a money-based score for lead value.
 */

module.exports = function aiScore(lead) {
    let score = 0;

    // Source authority
    if (lead.source === "google_maps") score += 20;
    if (lead.source === "yelp") score += 10;
    if (lead.source === "bbb") score += 30;

    // Ratings
    score += (lead.rating || 0) * 5;

    // Reviews
    score += Math.min(lead.review_count, 300) / 2;

    // Storm urgency
    if (lead.urgency > 50) score += 25;

    return Math.min(score, 100);
};
