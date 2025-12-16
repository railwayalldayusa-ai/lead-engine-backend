module.exports = function validateLead(lead) {
    const requiredFields = ["city", "zipcode", "description", "urgency", "source"];

    for (const field of requiredFields) {
        if (!lead[field]) {
            return { valid: false, error: `Missing required field: ${field}` };
        }
    }

    if (typeof lead.urgency !== "number" || lead.urgency < 0 || lead.urgency > 100) {
        return { valid: false, error: "Urgency must be a number between 0–100" };
    }

    return { valid: true };
};
