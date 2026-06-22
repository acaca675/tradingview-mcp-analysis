export function
calculatePositionSize({

    capital,

    riskPercent,

    entry,

    stopLoss

}) {

    const riskAmount =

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

    const size =

        riskAmount /
        stopDistance;

    return {

        riskAmount,

        stopDistance,

        positionSize:

            Number(
                size.toFixed(4)
            )
    };
}