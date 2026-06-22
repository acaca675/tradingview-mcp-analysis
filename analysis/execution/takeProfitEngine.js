export function calculateTakeProfit({

    entry,

    stopLoss,

    riskReward = 2

}) {

    const risk =

        Math.abs(
            entry -
            stopLoss
        );

    const takeProfit =

        entry +

        (
            risk *
            riskReward
        );

    return {

        entry,

        stopLoss,

        risk,

        riskReward,

        takeProfit:
            Number(
                takeProfit
                .toFixed(2)
            )
    };
}