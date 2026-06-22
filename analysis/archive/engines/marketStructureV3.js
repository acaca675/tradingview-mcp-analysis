export function analyzeMarketStructureV3(
    bars
) {

    if (
        bars.length < 60
    ) {

        return {

            trend: "UNKNOWN",

            structure: "UNKNOWN",

            score: 0
        };
    }

    const recent =
        bars.slice(-30);

    const highs =
        recent.map(
            b => b.high
        );

    const lows =
        recent.map(
            b => b.low
        );

    const firstHalfHigh =
        Math.max(
            ...highs.slice(0, 15)
        );

    const secondHalfHigh =
        Math.max(
            ...highs.slice(15)
        );

    const firstHalfLow =
        Math.min(
            ...lows.slice(0, 15)
        );

    const secondHalfLow =
        Math.min(
            ...lows.slice(15)
        );

    const higherHigh =
        secondHalfHigh >
        firstHalfHigh;

    const higherLow =
        secondHalfLow >
        firstHalfLow;

    const lowerHigh =
        secondHalfHigh <
        firstHalfHigh;

    const lowerLow =
        secondHalfLow <
        firstHalfLow;

    if (
        higherHigh &&
        higherLow
    ) {

        return {

            trend:
                "BULLISH",

            structure:
                "HH_HL",

            score: 90
        };
    }

    if (
        lowerHigh &&
        lowerLow
    ) {

        return {

            trend:
                "BEARISH",

            structure:
                "LH_LL",

            score: 90
        };
    }

    return {

        trend:
            "RANGING",

        structure:
            "SIDEWAYS",

        score: 50
    };
}