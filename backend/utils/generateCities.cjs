const fs = require("fs");
const path = require("path");
const states = require("../config/states.cjs");

const outputFile = path.join(__dirname, "../config/cities.generated.cjs");

const cities = [];

for (const [state, data] of Object.entries(states)) {
  for (const tier of Object.values(data)) {
    for (const city of tier) {
      cities.push(`${city} ${state}`);
    }
  }
}

const content = `module.exports = ${JSON.stringify(cities, null, 2)};\n`;

fs.writeFileSync(outputFile, content);

console.log("? cities.generated.cjs created");
console.log("?? Total cities:", cities.length);
