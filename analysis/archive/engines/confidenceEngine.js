export function calculateConfidenceV4({
  trendStrength = 0,
  compressionScore = 0,
  volumeScore = 0,
  context = "NEUTRAL"
}) {
  let score = 0;

  score += Math.min(Number(trendStrength) || 0, 25);
  score += Math.min(Number(compressionScore) || 0, 15);
  score += Math.min(Number(volumeScore) || 0, 20);

  if (context === "BULLISH_AT_SUPPORT" || context === "BEARISH_AT_RESISTANCE") {
    score += 40;
  } else {
    score += 10;
  }

  let grade = "D";
  if (score >= 85) grade = "A";
  else if (score >= 70) grade = "B";
  else if (score >= 55) grade = "C";

  return {
    confidence: Number(score.toFixed(0)),
    grade
  };
}

/**
 * Public adapter for the rest of the repo.
 * This is the stable export every report/system should import.
 */
export function calculateConfidence({
  candles = [],
  structure = {},
  regime = {},
  momentum = {},
  volume = {}
} = {}) {
  const trend =
    String(structure?.trend || structure?.direction || "NEUTRAL").toUpperCase();

  const momentumState =
    String(momentum?.state || momentum?.momentum || momentum?.signal || "WEAK").toUpperCase();

  const volumeState =
    String(volume?.state || volume?.volume || volume?.signal || "NORMAL").toUpperCase();

  let trendStrength = 10;
  if (trend === "BULLISH" || trend === "BEARISH") trendStrength = 20;

  let compressionScore = 5;
  const regimeName =
    String(regime?.regime || regime?.marketRegime || "UNKNOWN").toUpperCase();

  if (regimeName.includes("COMPRESSION")) compressionScore = 15;
  else if (regimeName.includes("TREND")) compressionScore = 10;

  let volumeScore = 10;
  if (volumeState.includes("HIGH")) volumeScore = 20;
  else if (volumeState.includes("LOW")) volumeScore = 5;

  let context = "NEUTRAL";
  if (trend === "BULLISH") context = "BULLISH_AT_SUPPORT";
  if (trend === "BEARISH") context = "BEARISH_AT_RESISTANCE";

  return calculateConfidenceV4({
    trendStrength,
    compressionScore,
    volumeScore,
    context
  });
}