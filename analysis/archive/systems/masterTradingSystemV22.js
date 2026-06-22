import fs from "fs";

import { analyzeMarketStructure } from "../engines/marketStructure.js";
import { detectRegime } from "../engines/regimeEngine.js";
import { calculateConfidence } from "../engines/confidenceEngine.js";
import { analyzeMomentum } from "../engines/momentumEngine.js";
import { analyzeVolume } from "../engines/volumeEngine.js";
import { calculateATRRisk } from "../engines/atrRiskEngine.js";

import { portfolioRiskManager } from "../portfolio/portfolioRiskManager.js";
import { runPaperTradingFramework } from "../paper/paperTradingFramework.js";
import { updatePaperPositions } from "../paper/paperPositionTracker.js";
import { calculatePaperPerformance } from "../paper/paperPerformanceTracker.js";

import {
  saveTradeToDatabase,
  loadTradeDatabase
} from "../database/tradeDatabaseV2.js";

import { generateReason } from "../reports/reasonEngine.js";

const DATA_PATHS = {
  BTCUSD: "../data/BTCUSD.json",
  ETHUSD: "../data/ETHUSD.json",
  ADAUSD: "../data/ADAUSD.json"
};

function loadJSON(path) {

    const data =
        JSON.parse(
            fs.readFileSync(
                new URL(
                    path,
                    import.meta.url
                ),
                "utf8"
            )
        );

    return data.bars ?? data;
}

function getLatestPrice(candles = []) {
  if (!Array.isArray(candles) || candles.length === 0) return 0;
  const last = candles[candles.length - 1];
  return Number(last.close ?? last.c ?? 0);
}

function normalizeTrend(structureResult) {
  if (!structureResult) return "NEUTRAL";

  if (typeof structureResult === "string") {
    return structureResult.toUpperCase();
  }

  if (structureResult.trend) {
    return String(structureResult.trend).toUpperCase();
  }

  if (structureResult.direction) {
    return String(structureResult.direction).toUpperCase();
  }

  if (structureResult.marketStructure) {
    return String(structureResult.marketStructure).toUpperCase();
  }

  return "NEUTRAL";
}

function normalizeMomentum(momentumResult) {
  if (!momentumResult) return "WEAK";

  if (typeof momentumResult === "string") {
    return momentumResult.toUpperCase();
  }

  if (momentumResult.momentum) {
    return String(momentumResult.momentum).toUpperCase();
  }

  if (momentumResult.signal) {
    return String(momentumResult.signal).toUpperCase();
  }

  if (momentumResult.strength) {
    return String(momentumResult.strength).toUpperCase();
  }

  return "WEAK";
}

function normalizeVolume(volumeResult) {
  if (!volumeResult) return "NORMAL";

  if (typeof volumeResult === "string") {
    return volumeResult.toUpperCase();
  }

  if (volumeResult.volume) {
    return String(volumeResult.volume).toUpperCase();
  }

  if (volumeResult.state) {
    return String(volumeResult.state).toUpperCase();
  }

  if (volumeResult.signal) {
    return String(volumeResult.signal).toUpperCase();
  }

  return "NORMAL";
}

function normalizeRegime(regimeResult) {
  if (!regimeResult) return "UNKNOWN";

  if (typeof regimeResult === "string") {
    return regimeResult.toUpperCase();
  }

  if (regimeResult.regime) {
    return String(regimeResult.regime).toUpperCase();
  }

  if (regimeResult.marketRegime) {
    return String(regimeResult.marketRegime).toUpperCase();
  }

  return "UNKNOWN";
}

function normalizeConfidence(confidenceResult) {
  if (typeof confidenceResult === "number") return confidenceResult;
  if (!confidenceResult) return 50;

  if (typeof confidenceResult.confidence === "number") {
    return confidenceResult.confidence;
  }

  if (typeof confidenceResult.score === "number") {
    return confidenceResult.score;
  }

  if (typeof confidenceResult.value === "number") {
    return confidenceResult.value;
  }

  return 50;
}

function getDirectionFromSignal({ trend, confidence }) {
  if (trend === "BULLISH" && confidence >= 65) return "BUY";
  if (trend === "BEARISH" && confidence >= 65) return "SELL";
  return "NO_TRADE";
}

function buildTradePlan({
  symbol,
  price,
  trend,
  confidence,
  atrRisk
}) {
  const direction = getDirectionFromSignal({ trend, confidence });

  if (direction === "NO_TRADE") {
    return { action: "NO_TRADE" };
  }

  const atr = Number(atrRisk?.atr ?? atrRisk?.value ?? atrRisk ?? 0);
  const riskDistance = atr > 0 ? atr : price * 0.01;

  let stopLoss = 0;
  let takeProfit = 0;

  if (direction === "BUY") {
    stopLoss = price - riskDistance;
    takeProfit = price + riskDistance * 2;
  } else {
    stopLoss = price + riskDistance;
    takeProfit = price - riskDistance * 2;
  }

  return {
    id: Date.now(),
    symbol,
    direction,
    entry: Number(price.toFixed(2)),
    stopLoss: Number(stopLoss.toFixed(2)),
    takeProfit: Number(takeProfit.toFixed(2)),
    size: 1,
    confidence,
    status: "OPEN",
    openTime: new Date().toISOString()
  };
}

function analyzeSymbol(symbol) {
  const rawData =
    loadJSON(DATA_PATHS[symbol]);

const candles =
    rawData.bars ?? rawData;
  const price = getLatestPrice(candles);

  const structure = analyzeMarketStructure(candles);
 import { analyzeVolatility }
from "../engines/volatilityEngine.js";
const volatility =
    analyzeVolatility(candles);

const structure =
    analyzeMarketStructure(candles);

const momentum =
    analyzeMomentum(
        candles.map(
            bar => bar.close
        )
    );

const volume =
    analyzeVolume(candles);

const volatility = {
    state: "NORMAL"
};

const regime =
    detectRegime({
        structure,
        momentum,
        volatility
    });

  const atrRisk = calculateATRRisk(candles);

  const trend = normalizeTrend(structure);
  const normalizedMomentum = normalizeMomentum(momentum);
  const normalizedVolume = normalizeVolume(volume);
  const normalizedRegime = normalizeRegime(regime);
  const normalizedConfidence = normalizeConfidence(confidence);

  const tradePlan = buildTradePlan({
    symbol,
    price,
    trend,
    confidence: normalizedConfidence,
    atrRisk
  });

  const reason = generateReason({
    trend,
    momentum: normalizedMomentum,
    volume: normalizedVolume,
    confidence: normalizedConfidence,
    regime: normalizedRegime,
    decision:
      tradePlan.action === "NO_TRADE"
        ? "WAIT"
        : tradePlan.direction
  });

  return {
    symbol,
    price,
    trend,
    momentum: normalizedMomentum,
    volume: normalizedVolume,
    regime: normalizedRegime,
    confidence: normalizedConfidence,
    tradePlan,
    reason
  };
}

function printTradePlan(plan) {
  if (!plan || plan.action === "NO_TRADE") {
    console.log({ action: "NO_TRADE" });
    return;
  }

  console.log(plan);
}

function printPositions(positions = []) {
  console.log("\nPOSITIONS");
  console.table(positions);
}

function printPerformance(performance = {}) {
  console.log("\nPERFORMANCE");
  console.table([
    {
      positions: performance.positions ?? 0,
      winners: performance.winners ?? 0,
      losers: performance.losers ?? 0,
      totalPnL: performance.totalPnL ?? 0
    }
  ]);
}

export function runV22() {
  console.log("\n====================================");
  console.log("MASTER TRADING SYSTEM V22");
  console.log("====================================\n");

  const symbols = ["BTCUSD", "ETHUSD", "ADAUSD"];
  const analyses = symbols.map(analyzeSymbol);

  const portfolioInput = analyses.map(item => ({
    symbol: item.symbol,
    price: item.price,
    trend: item.trend,
    confidence: item.confidence,
    regime: item.regime,
    tradePlan: item.tradePlan
  }));

  const portfolioDecision =
    portfolioRiskManager({

        heat:
            selectedTrades.length,

        drawdown: 0,

        activePositions:
            selectedTrades.length
    });

  const selectedTrades = analyses
    .map(item => item.tradePlan)
    .filter(plan => plan && plan.action !== "NO_TRADE");

  if (selectedTrades.length === 0) {
    console.log({ action: "NO_TRADE" });
    return {
      analyses,
      portfolioDecision,
      positions: [],
      performance: {},
      database: loadTradeDatabase()
    };
  }

  const chosenTrade = selectedTrades[0];
  printTradePlan(chosenTrade);

  const paperCycle = runPaperTradingFramework({
    trades: [chosenTrade]
  });

  const latestPrices = Object.fromEntries(
    analyses.map(item => [item.symbol, item.price])
  );

  const positions = updatePaperPositions({ latestPrices });
  const performance = calculatePaperPerformance();

  const chosenAnalysis =
    analyses.find(item => item.symbol === chosenTrade.symbol) ?? null;

  saveTradeToDatabase({
    id: chosenTrade.id,
    symbol: chosenTrade.symbol,
    direction: chosenTrade.direction,
    entry: chosenTrade.entry,
    stopLoss: chosenTrade.stopLoss,
    takeProfit: chosenTrade.takeProfit,
    size: chosenTrade.size,
    strategy: "UNKNOWN",
    confidence: chosenTrade.confidence ?? null,
    regime: chosenAnalysis?.regime ?? "UNKNOWN",
    reason: chosenAnalysis?.reason ?? [],
    source: "V22",
    status: chosenTrade.status,
    openTime: chosenTrade.openTime
  });

  printPositions(positions);
  printPerformance(performance);

  return {
    analyses,
    portfolioDecision,
    paperCycle,
    positions,
    performance,
    database: loadTradeDatabase()
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runV22();
}