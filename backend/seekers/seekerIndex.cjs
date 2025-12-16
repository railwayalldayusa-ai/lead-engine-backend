/**
 * seekerIndex.cjs — FULL VERSION
 */

const seekReddit = require("./seekReddit.cjs");
const seekCraigslist = require("./seekCraigslist.cjs");
const seekCityData = require("./seekCityData.cjs");

module.exports = {
    reddit: seekReddit,
    craigslist: seekCraigslist,
    citydata: seekCityData
};
