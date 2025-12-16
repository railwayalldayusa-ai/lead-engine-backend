const db = require("../db/db.cjs");

module.exports = function smsBot(incoming) {
    const text = incoming.text.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hi! I saw you need roofing help. Can you describe the issue?";
    }

    if (text.includes("leak")) {
        return "A roof leak is urgent. Is water entering the home?";
    }

    if (text.includes("quote") || text.includes("estimate")) {
        return "We can arrange a roofer now. What city are you located in?";
    }

    if (text.includes("yes")) {
        return "Thank you. I'll connect you with a roofer immediately.";
    }

    return "Thanks! Can you share more details about the roofing problem?";
};
