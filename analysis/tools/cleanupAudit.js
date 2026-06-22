import fs from "fs";

console.log("\n====================================");
console.log("CLEANUP AUDIT");
console.log("====================================\n");

const checks = [
  { name: "Master system", file: "masterTradingSystemV22.js" },
  { name: "Project map", file: "projectMap.js" },
  { name: "Project registry", file: "core/projectRegistry.js" },
  { name: "System audit", file: "systemAudit.js" },
  { name: "Dependency audit", file: "dependencyAudit.js" },
  { name: "Market analysis report", file: "reports/marketAnalysisReport.js" },
  { name: "Trader dashboard", file: "reports/traderDashboard.js" },
  { name: "Paper framework", file: "paper/paperTradingFramework.js" },
  { name: "Paper position tracker", file: "paper/paperPositionTracker.js" },
  { name: "Paper performance tracker", file: "paper/paperPerformanceTracker.js" },
  { name: "Trade database", file: "database/tradeDatabaseV2.js" }
];

const results = checks.map(item => ({
  name: item.name,
  file: item.file,
  exists: fs.existsSync(item.file)
}));

console.table(results);

const missing = results.filter(r => !r.exists);

if (missing.length === 0) {
  console.log("CLEANUP STATUS: OK");
} else {
  console.log("CLEANUP STATUS: MISSING FILES");
  console.table(missing);
}