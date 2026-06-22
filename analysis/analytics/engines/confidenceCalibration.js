export function calibrateConfidence({

    rawConfidence,

    historicalWinRate,

    profitFactor

}) {

    const winRateFactor =

        historicalWinRate *
        0.2;

    const pfFactor =

        profitFactor *
        5;

    let calibrated =

        rawConfidence

        - 20

        + winRateFactor

        + pfFactor;

    calibrated =

        Math.max(

            0,

            Math.min(
                100,
                calibrated
            )
        );

    return {

        rawConfidence,

        historicalWinRate,

        profitFactor,

        calibratedConfidence:

            Number(
                calibrated.toFixed(
                    2
                )
            )
    };
}