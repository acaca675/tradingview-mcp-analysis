export function createExecution({

    symbol,

    allocation,

    riskCapital,

    currentPrice,

    stopLossPrice

}) {

    const stopDistance =

        Math.abs(

            currentPrice -
            stopLossPrice

        );

    const quantity =

        allocation /
        currentPrice;

    const riskPerUnit =

        stopDistance;

    const maxUnits =

        riskCapital /
        riskPerUnit;

    return {

        symbol,

        entry:
            currentPrice,

        stopLoss:
            stopLossPrice,

        allocation:
            Number(
                allocation.toFixed(2)
            ),

        quantity:
            Number(
                quantity.toFixed(4)
            ),

        maxUnits:
            Number(
                maxUnits.toFixed(4)
            ),

        riskCapital:
            Number(
                riskCapital.toFixed(2)
            ),

        status:
            "READY"
    };
}