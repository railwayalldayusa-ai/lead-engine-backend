/**
 * applyStealthPatch.cjs — PACK 6
 * Drop-in wrapper to replace axios/fetch with stealthGet()
 */

const { stealthGet } = require("./stealthRequest.cjs");

module.exports.fetchHTML = async function fetchHTML(url) {
    const html = await stealthGet(url);
    return html || "";
};
