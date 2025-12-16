/**
 * brave.cjs — SIMULATED BRAVE SCRAPER
 * -------------------------------------------------
 * Replace with Brave Search API or web scraping later.
 */

const extractEmails = require("../utils/extractEmails.cjs");

module.exports = async function braveScraper(city) {
    console.log(">> Simulating Brave scrape for:", city);

    return [
        {
            business_name: "Rapid Response Roofing",
            rating: 4.4,
            review_count: 89,
            category: "Emergency Roof Repair",
            website: "https://rapidroofresponse.com",
            phone: "(972) 555-7712",
            address: "919 Maple Dr, " + city,
            latitude: 32.78,
            longitude: -96.81,
            google_id: "br-001",
            urgency: 88,
            description: "emergency tarp service",
            emails: extractEmails("support@rapidroofresponse.com"),
            source: "brave"
        },
        {
            business_name: "Elite Roofing Masters",
            rating: 4.7,
            review_count: 201,
            category: "Roofing Contractor",
            website: "https://eliteroofmasters.com",
            phone: "(469) 555-3399",
            address: "22 Cedar Ridge, " + city,
            latitude: 32.79,
            longitude: -96.79,
            google_id: "br-002",
            urgency: 73,
            description: "full roof replacement",
            emails: extractEmails("service@eliteroofmasters.com"),
            source: "brave"
        }
    ];
};
