import { loadTrades } from "../database/tradeDatabaseV2.js";

function normalizeTrade(trade) {
  return {
    strategy: trade.strategy ?? "UNKNOWN",
    direction: trade.direction ?? "UNKNOWN",
    entry: Number(trade.entry ?? 0),
    exit: Number(trade.exit ?? trade.currentPrice ?? 0),
    pnl: Number(trade.pnl ?? 0),
    success: Number(trade.pnl ?? 0) > 0
  };
}

function buildSummary(trades = []) {
  const closedTrades = trades.filter(t => t.status === "CLOSED");
  const openTrades = trades.filter(t => t.status === "OPEN");

  const wins = trades.filter(t => Number(t.pnl ?? 0) > 0).length;
  const losses = trades.filter(t => Number(t.pnl ?? 0) < 0).length;
  const totalPnL = trades.reduce((sum, t) => sum + Number(t.pnl ?? 0), 0);

  const totalResolved = wins + losses;
  const winRate = totalResolved === 0 ? 0 : Number(((wins / totalResolved) * 100).toFixed(2));

  return {
    openTrades: openTrades.length,
    closedTrades: closedTrades.length,
    wins,
    losses,
    winRate,
    totalPnL: Number(totalPnL.toFixed(2))
  };
}

function runTraderDashboard() {
  console.log("\n====================================");
  console.log("TRADER DASHBOARD FINAL");
  console.log("====================================\n");

  const db = loadTrades();
  const trades = Array.isArray(db) ? db : db.trades ?? [];

  const summary = buildSummary(trades);

  console.table([summary]);

  console.log("\nLATEST TRADES");
  console.table(
    trades
      .slice(-10)
      .reverse()
      .map(normalizeTrade)
  );

  return {
    summary,
    latestTrades: trades.slice(-10).reverse().map(normalizeTrade)
  };
}

runTraderDashboard();