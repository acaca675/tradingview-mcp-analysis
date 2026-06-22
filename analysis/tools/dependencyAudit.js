import fs from "fs";

console.log("\n====================================");
console.log("DEPENDENCY AUDIT");
console.log("====================================\n");

const dependencies = [
  "masterTradingSystemV22.js",
  "paper/paperTradingFramework.js",
  "paper/paperPositionTracker.js",
  "paper/paperPerformanceTracker.js",
  "database/tradeDatabaseV2.js",
  "reports/marketAnalysisReport.js",
  "reports/traderDashboard.js"
];

const results = dependencies.map(file => ({
  dependency: file,
  exists: fs.existsSync(file)
}));

console.table(results);

const missing = results.filter(r => !r.exists);

if (missing.length === 0) {
  console.log("DEPENDENCY STATUS: OK");
} else {
  console.log("DEPENDENCY STATUS: MISSING IMPORTS");
  console.table(missing);
}