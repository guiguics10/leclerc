const fs = require("fs");

const matchString = fs.readFileSync("./matching.json");
const match = JSON.parse(matchString);

const keys = Object.keys(match);

console.log(keys.length);
