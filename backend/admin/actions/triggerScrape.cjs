const controller = require("../../queue/controller.cjs");
const readline = require("readline");

module.exports = async function triggerScrape() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    rl.question("City: ", (city) => {
        rl.question("Category: ", (category) => {
            controller.addScrape(city, category);
            rl.close();
        });
    });
};
