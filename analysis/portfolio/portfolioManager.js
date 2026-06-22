export function calculatePositionSize({

    capital,

    riskPercent,

    entry,

    stopLoss

}) {

    const riskAmount =
        capital *
        (riskPercent / 100);

    const stopDistance =
        Math.abs(
            entry - stopLoss
        );

    if (
        stopDistance <= 0
    ) {

        return {

            capital,

            riskPercent,

            riskAmount,

            stopDistance,

            positionSize: 0,

            maxLoss: 0,

            valid: false
        };
    }

    const positionSize =
        riskAmount /
        stopDistance;

    return {

        capital,

        riskPercent,

        riskAmount,

        stopDistance,

        positionSize:
            Number(
                positionSize.toFixed(4)
            ),

        maxLoss:
            Number(
                riskAmount.toFixed(2)
            ),

        valid: true
    };
}