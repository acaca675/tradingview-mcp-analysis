export function recommendPosition({

    capital,

    riskPercent,

    entry,

    stopLoss,

    confidence

}) {

    const riskCapital =

        capital *

        (
            riskPercent /
            100
        );

    const stopDistance =

        Math.abs(

            entry -
            stopLoss
        );

    const positionSize =

        riskCapital /
        stopDistance;

    let allocationFactor =

        confidence /
        100;

    allocationFactor =

        Math.min(
            allocationFactor,
            1
        );

    const recommendedCapital =

        capital *
        allocationFactor;

    return {

        capital,

        riskCapital:

            Number(
                riskCapital.toFixed(
                    2
                )
            ),

        stopDistance:

            Number(
                stopDistance.toFixed(
                    2
                )
            ),

        positionSize:

            Number(
                positionSize.toFixed(
                    4
                )
            ),

        allocation:

            Number(
                recommendedCapital.toFixed(
                    2
                )
            ),

        confidence
    };
}