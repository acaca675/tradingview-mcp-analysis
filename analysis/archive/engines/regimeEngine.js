export function detectRegimeV4({
  structure = {},
  trendStrength = { strength: 50 },
  momentum = {},
  volatility = {}
}) {
  const trendScore = Number(trendStrength?.strength ?? 50);

  const momentumState = String(momentum?.state || "").toUpperCase();
  const volatilityState = String(volatility?.state || "NORMAL").toUpperCase();
  const trend = String(structure?.trend || "NEUTRAL").toUpperCase();

  const momentumBull =
    momentumState === "BULLISH" || momentumState === "STRONG_BULLISH";

  const momentumBear =
    momentumState === "BEARISH" || momentumState === "STRONG_BEARISH";

  if (trend === "BULLISH" && trendScore > 60 && momentumBull) {
    if (volatilityState === "HIGH" || volatilityState === "EXTREME") {
      return { regime: "VOLATILE_BULLISH", confidence: 90 };
    }
    return { regime: "TRENDING_BULLISH", confidence: 85 };
  }

  if (trend === "BEARISH" && trendScore > 60 && momentumBear) {
    if (volatilityState === "HIGH" || volatilityState === "EXTREME") {
      return { regime: "VOLATILE_BEARISH", confidence: 90 };
    }
    return { regime: "TRENDING_BEARISH", confidence: 85 };
  }

  if (volatilityState === "LOW") {
    return { regime: "COMPRESSION", confidence: 70 };
  }

  return { regime: "RANGING", confidence: 60 };
}

/**
 * Stable public adapter for reports/systems.
 * Can accept raw candles OR structured inputs.
 */
export function detectRegime(input = {}) {
  // If caller sends candles array directly
  if (Array.isArray(input)) {
    const candles = input;
    if (!candles.length) return { regime: "UNKNOWN", confidence: 50 };

    const first = candles[0];
    const last = candles[candles.length - 1];

    const firstClose = Number(first?.close ?? first?.c ?? 0);
    const lastClose = Number(last?.close ?? last?.c ?? 0);
    const changePct = firstClose ? ((lastClose - firstClose) / firstClose) * 100 : 0;

    let trend = "NEUTRAL";
    if (changePct > 1) trend = "BULLISH";
    else if (changePct < -1) trend = "BEARISH";

    return {
      regime:
        trend === "BULLISH"
          ? "TRENDING_BULLISH"
          : trend === "BEARISH"
          ? "TRENDING_BEARISH"
          : "RANGING",
      confidence: 60
    };
  }

  return detectRegimeV4(input);
}