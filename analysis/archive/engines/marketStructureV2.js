export function analyzeMarketStructure(bars) {

    if (bars.length < 20) {

        return {

            trend: "UNKNOWN",

            structure: "UNKNOWN",

            score: 0
        };
    }

    const recent = bars.slice(-20);

    const highs =
        recent.map(x => x.high);

    const lows =
        recent.map(x => x.low);

    const recentHigh =
        Math.max(...highs.slice(-5));

    const previousHigh =
        Math.max(...highs.slice(0, 15));

    const recentLow =
        Math.min(...lows.slice(-5));

    const previousLow =
        Math.min(...lows.slice(0, 15));

    const higherHigh =
        recentHigh >
        previousHigh;

    const higherLow =
        recentLow >
        previousLow;

    const lowerHigh =
        recentHigh <
        previousHigh;

    const lowerLow =
        recentLow <
        previousLow;

    if (
        higherHigh &&
        higherLow
    ) {

        return {

            trend: "BULLISH",

            structure: "HH_HL",

            score: 90
        };
    }

    if (
        lowerHigh &&
        lowerLow
    ) {

        return {

            trend: "BEARISH",

            structure: "LH_LL",

            score: 90
        };
    }

    return {

        trend: "RANGING",

        structure: "SIDEWAYS",

        score: 50
    };
}