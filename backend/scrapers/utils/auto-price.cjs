/**
 * utils/auto-price.cjs
 * ---------------------------------------------
 * Deterministic lead pricing engine
 * - No randomness
 * - Based on urgency, source, and category
 * - Always returns integer cents
 */

function autoPrice(lead) {
    let base = 2500; // $25.00 baseline

    // Urgency multiplier
    if (lead.urgency >= 80) base += 2500;        // +$25
    else if (lead.urgency >= 60) base += 1500;   // +$15
    else if (lead.urgency >= 40) base += 750;    // +$7.50

    // Source weighting
    if (lead.source) {
        const src = lead.source.toLowerCase();
        if (src.includes("google")) base += 2000;
        else if (src.includes("facebook")) base += 1500;
        else if (src.includes("reddit")) base += 500;
        else if (src.includes("craigslist")) base += 250;
    }

    // Category weighting
    if (lead.category) {
        const cat = lead.category.toLowerCase();
        if (cat.includes("hail") || cat.includes("storm")) base += 2000;
        if (cat.includes("repair")) base += 1000;
        if (cat.includes("inspection")) base += 750;
    }

    // Absolute floor & ceiling
    if (base < 1500) base = 1500;     // $15 min
    if (base > 15000) base = 15000;   // $150 max

    return base;
}

module.exports = autoPrice;
