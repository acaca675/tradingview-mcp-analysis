export function analyzeEMA(
    emaFast,
    emaSlow,
    emaTrend
) {

    const bullish =
        emaFast > emaSlow &&
        emaSlow > emaTrend;

    const bearish =
        emaFast < emaSlow &&
        emaSlow < emaTrend;

    return {
        bullish,
        bearish,
        aligned: bullish || bearish,
        direction: bullish
            ? "bullish"
            : bearish
            ? "bearish"
            : "mixed"
    };
}