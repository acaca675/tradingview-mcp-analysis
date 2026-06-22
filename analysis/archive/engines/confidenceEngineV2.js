export function calculateConfidenceV2({

    trend,

    aligned,

    rr,

    validTrade,

    trendStrength

}) {

    let score = 0;

    // Trend
    if (
        trend === "bullish" ||
        trend === "bearish"
    ) {
        score += 25;
    }

    // Multi Timeframe Alignment
    if (aligned) {
        score += 25;
    }

    // Risk Reward
    if (rr >= 3) {
        score += 25;
    }
    else if (rr >= 2) {
        score += 20;
    }
    else if (rr >= 1.5) {
        score += 10;
    }

    // Trade Level Valid
    if (validTrade) {
        score += 15;
    }

    // Trend Strength
    if (
        trendStrength === "STRONG"
    ) {
        score += 10;
    }
    else if (
        trendStrength === "MODERATE"
    ) {
        score += 5;
    }

    return {

        confidence: score,

        grade:
            score >= 90
                ? "A+"

            : score >= 80
                ? "A"

            : score >= 70
                ? "B"

            : score >= 60
                ? "C"

            : "D"
    };
}