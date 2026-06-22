export function analyzeTrend(swings) {

    const highs = swings.swingHighs;
    const lows = swings.swingLows;

    if (highs.length < 2 || lows.length < 2) {
        return {
            trend: "unknown",
            structure: "insufficient_swings"
        };
    }

    const lastHigh = highs[highs.length - 1];
    const prevHigh = highs[highs.length - 2];

    const lastLow = lows[lows.length - 1];
    const prevLow = lows[lows.length - 2];

    const higherHigh = lastHigh.price > prevHigh.price;
    const higherLow = lastLow.price > prevLow.price;

    const lowerHigh = lastHigh.price < prevHigh.price;
    const lowerLow = lastLow.price < prevLow.price;

    if (higherHigh && higherLow) {
        return {
            trend: "bullish",
            structure: "HH_HL"
        };
    }

    if (lowerHigh && lowerLow) {
        return {
            trend: "bearish",
            structure: "LH_LL"
        };
    }

    return {
        trend: "sideways",
        structure: "mixed"
    };
}