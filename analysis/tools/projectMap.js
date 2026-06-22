export const projectMap = {
  activeSystem: "masterTradingSystemV22",

  systems: {
    masterTradingSystemV22: "masterTradingSystemV22.js"
  },

  reports: {
    marketAnalysis: "reports/marketAnalysisReport.js",
    traderDashboard: "reports/traderDashboard.js"
  },

  paper: {
    framework: "paper/paperTradingFramework.js",
    positionTracker: "paper/paperPositionTracker.js",
    performanceTracker: "paper/paperPerformanceTracker.js"
  },

  database: {
    trades: "database/tradeDatabaseV2.js"
  },

  engines: {
    regime: "engines/regimeEngine.js",
    structure: "engines/marketStructure.js",
    confidence: "engines/confidenceEngine.js",
    volume: "engines/volumeEngine.js",
    momentum: "engines/momentumEngine.js",
    atrRisk: "engines/atrRiskEngine.js"
  },

  portfolio: {
    riskManager: "portfolio/portfolioRiskManager.js"
  }
};