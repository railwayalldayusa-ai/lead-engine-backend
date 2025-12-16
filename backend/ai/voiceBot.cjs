module.exports = function voiceBot(transcript) {
    const t = transcript.toLowerCase();

    if (t.includes("hello") || t.includes("hi")) {
        return "Hello! I'm calling to help you with your roofing issue. Can you briefly describe the problem?";
    }

    if (t.includes("leak")) {
        return "I understand. Roof leaks can worsen quickly. Have you noticed water stains or dripping inside the home?";
    }

    if (t.includes("hail") || t.includes("storm")) {
        return "Storm damage is common in your area. Do you see missing shingles or visible roof cracks?";
    }

    if (t.includes("estimate")) {
        return "I can arrange a free estimate shortly. What city are you located in?";
    }

    return "I see. Can you tell me more about the roofing issue so we can match the right contractor?";
};
