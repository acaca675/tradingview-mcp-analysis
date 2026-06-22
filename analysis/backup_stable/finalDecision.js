export function getDecision(
    trend,
    confidence,
    rr
) {

    if (confidence < 70) {
        return "NO_TRADE";
    }

    if (rr < 2) {
        return "NO_TRADE";
    }

    if (trend === "bullish") {
        return "BUY";
    }

    if (trend === "bearish") {
        return "SELL";
    }

    return "NO_TRADE";
}