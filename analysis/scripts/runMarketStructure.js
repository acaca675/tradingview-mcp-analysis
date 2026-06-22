import fs from "fs";
import { detectMarketStructure } from "./marketStructure.js";

const raw = fs.readFileSync("./btc_ohlcv_clean.json", "utf8");

const data = JSON.parse(raw);

const bars = data.bars;

const result = detectMarketStructure(bars);

console.log("========== MARKET STRUCTURE ==========");
console.log(result);