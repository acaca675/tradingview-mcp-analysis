export function calculateRiskReward({

    entry,

    stopLoss,

    takeProfit

}) {

    const risk =

        Math.abs(

            entry -
            stopLoss
        );

    const reward =

        Math.abs(

            takeProfit -
            entry
        );

    const rr =

        risk === 0

        ? 0

        :

        reward / risk;

    return {

        entry,

        stopLoss,

        takeProfit,

        risk:
            Number(
                risk.toFixed(2)
            ),

        reward:
            Number(
                reward.toFixed(2)
            ),

        rr:
            Number(
                rr.toFixed(2)
            )
    };
}