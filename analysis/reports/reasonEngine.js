export function generateReason({
  trend = "NEUTRAL",
  momentum = "WEAK",
  volume = "NORMAL",
  confidence = 50,
  regime = "UNKNOWN",
  decision = "WAIT"
}) {
  const reasons = [];

  if (trend === "BULLISH") reasons.push("Bullish Trend");
  if (trend === "BEARISH") reasons.push("Bearish Trend");

  if (momentum === "STRONG") reasons.push("Strong Momentum");
  if (volume === "HIGH") reasons.push("High Volume Confirmation");
  if (confidence >= 70) reasons.push("High Confidence Setup");

  if (decision === "WAIT" && reasons.length === 0) {
    reasons.push("No clear trading edge");
  }

  if (regime === "VOLATILE") {
    reasons.push("High volatility regime");
  }

  return reasons;
}