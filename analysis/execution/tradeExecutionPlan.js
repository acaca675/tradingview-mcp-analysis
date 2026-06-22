export function buildExecutionPlan({

    symbol,

    entry,

    stopLoss,

    takeProfit,

    capital,

    riskPercent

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

    const reward =

        Math.abs(

            takeProfit -
            entry
        );

    const rr =

        reward /
        stopDistance;

    return {

        symbol,

        entry,

        stopLoss,

        takeProfit,

        rr:
            Number(
                rr.toFixed(2)
            ),

        riskCapital,

        positionSize:
            Number(
                positionSize
                .toFixed(4)
            )
    };
}