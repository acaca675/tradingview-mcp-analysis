export function calculateRiskReward(
    entry,
    stopLoss,
    takeProfit
) {

    if (
        entry === null ||
        stopLoss === null ||
        takeProfit === null
    ) {
        return {
            risk: 0,
            reward: 0,
            rr: 0,
            valid: false
        };
    }

    const risk =
        Math.abs(
            entry - stopLoss
        );

    const reward =
        Math.abs(
            entry - takeProfit
        );

    if (risk === 0) {

        return {
            risk,
            reward,
            rr: 0,
            valid: false
        };
    }

    const rrRaw =
        reward / risk;

    const rr =
        Number(
            rrRaw.toFixed(2)
        );

    return {
        risk,
        reward,
        rr,
        valid: rr >= 2
    };
}