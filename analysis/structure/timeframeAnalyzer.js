export function analyzeTimeframes(
    timeframes
) {

    const trends =
        Object.values(
            timeframes
        );

    const first =
        trends[0];

    const aligned =
        trends.every(
            trend =>
                trend === first
        );

    return {

        aligned,

        dominantTrend:
            aligned
                ? first
                : "mixed",

        details:
            timeframes
    };
}