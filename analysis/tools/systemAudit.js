import fs from "fs";

console.log("\n====================================");
console.log("SYSTEM AUDIT");
console.log("====================================\n");

const requiredFiles = [
  "masterTradingSystemV22.js",
  "engines/regimeEngine.js",
  "engines/marketStructure.js",
  "engines/confidenceEngine.js",
  "engines/volumeEngine.js",
  "engines/momentumEngine.js",
  "engines/atrRiskEngine.js",
  "portfolio/portfolioRiskManager.js",
  "paper/paperTradingFramework.js",
  "database/tradeDatabaseV2.js",
  "reports/marketAnalysisReport.js",
  "reports/traderDashboard.js"
];

const results = requiredFiles.map(file => ({
  file,
  exists: fs.existsSync(file)
}));

console.table(results);

const missing = results.filter(r => !r.exists);

if (missing.length === 0) {
  console.log("SYSTEM STATUS: OK");
} else {
  console.log("SYSTEM STATUS: MISSING FILES");
  console.table(missing);
}