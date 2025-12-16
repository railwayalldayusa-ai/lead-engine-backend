/**
 * aiClient.cjs
 * ------------------------------------------------------
 * Centralized OpenAI client (embeddings + chat).
 */

const OpenAI = require("openai");

if (!process.env.OPENAI_API_KEY) {
    console.log("❌ OPENAI_API_KEY missing!");
}

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

module.exports = client;
