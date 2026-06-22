export function analyzeMarketStructure(candles = []) {
  if (!Array.isArray(candles) || candles.length < 2) {
    return {
      trend: "NEUTRAL",
      marketStructure: "NEUTRAL",
      direction: "NEUTRAL",
      swingHigh: null,
      swingLow: null
    };
  }

  const first = candles[0];
  const last = candles[candles.length - 1];

  const firstClose = Number(first?.close ?? first?.c ?? 0);
  const lastClose = Number(last?.close ?? last?.c ?? 0);

  const highs = candles.map(c => Number(c?.high ?? c?.h ?? 0));
  const lows = candles.map(c => Number(c?.low ?? c?.l ?? 0));

  const swingHigh = Math.max(...highs);
  const swingLow = Math.min(...lows);

  let trend = "NEUTRAL";
  if (lastClose > firstClose) trend = "BULLISH";
  else if (lastClose < firstClose) trend = "BEARISH";

  return {
    trend,
    marketStructure: trend,
    direction: trend,
    swingHigh,
    swingLow
  };
}