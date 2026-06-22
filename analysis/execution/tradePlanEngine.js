export function createTradePlan({

    symbol,

    price,

    confidence,

    atr,

    capital = 10000,

    riskPercent = 1

}) {

    const stopDistance =

        atr * 1.5;

    const entry =
        price;

    const stopLoss =

        price -
        stopDistance;

    const takeProfit =

        price +
        stopDistance * 2;

    const riskAmount =

        capital *

        (
            riskPercent /
            100
        );

    const positionSize =

        riskAmount /
        stopDistance;

    const rr =

        (
            takeProfit -
            entry
        )

        /

        (
            entry -
            stopLoss
        );

    let grade = "C";

    if (
        confidence >= 80
    ) grade = "A";

    else if (
        confidence >= 70
    ) grade = "B";

    return {

        symbol,

        entry:
            Number(
                entry.toFixed(2)
            ),

        stopLoss:
            Number(
                stopLoss.toFixed(2)
            ),

        takeProfit:
            Number(
                takeProfit.toFixed(2)
            ),

        riskReward:
            Number(
                rr.toFixed(2)
            ),

        positionSize:
            Number(
                positionSize.toFixed(4)
            ),

        grade
    };
}