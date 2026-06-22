import fs from "fs";

const raw = fs.readFileSync("./btc_ohlcv_clean.json", "utf8");

const data = JSON.parse(raw);

console.log("Success:", data.success);
console.log("Bar Count:", data.bar_count);
console.log("Keys:", Object.keys(data));