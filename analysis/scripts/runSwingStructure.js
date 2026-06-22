import fs from "fs";
import { findSwings } from "./swingStructure.js";
import { analyzeTrend } from "./trendAnalyzer.js";

const raw = fs.readFileSync("./btc_ohlcv_clean.json", "utf8");

const data = JSON.parse(raw);

const swings = findSwings(data.bars);

const result = analyzeTrend(swings);

console.log("========== SWING ANALYSIS ==========");
console.log(result);

console.log("Swing Highs:", swings.swingHighs.length);
console.log("Swing Lows:", swings.swingLows.length);