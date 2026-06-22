export function buildConfidenceBreakdown({

    trend,

    structure,

    volume,

    compression,

    context

}) {

    let trendScore = 0;
    let structureScore = 0;
    let volumeScore = 0;
    let compressionScore = 0;
    let contextScore = 0;

    if (
        trend === "BULLISH"
    )
        trendScore = 25;

    if (
        trend === "BEARISH"
    )
        trendScore = 20;

    if (
        structure === "HH_HL"
    )
        structureScore = 25;

    if (
        structure === "LH_LL"
    )
        structureScore = 20;

    if (
        volume === "EXTREME"
    )
        volumeScore = 20;

    else if (
        volume === "HIGH"
    )
        volumeScore = 17;

    else if (
        volume === "ABOVE_AVERAGE"
    )
        volumeScore = 15;

    else
        volumeScore = 10;

    if (
        compression === "EXPANSION"
    )
        compressionScore = 10;

    else if (
        compression === "NORMAL"
    )
        compressionScore = 7;

    else
        compressionScore = 4;

    if (
        context.includes(
            "SUPPORT"
        )
    )
        contextScore = 20;

    else if (
        context.includes(
            "BREAKOUT"
        )
    )
        contextScore = 18;

    else
        contextScore = 10;

    const total =

        trendScore +
        structureScore +
        volumeScore +
        compressionScore +
        contextScore;

    return {

        trendScore,

        structureScore,

        volumeScore,

        compressionScore,

        contextScore,

        total
    };
}