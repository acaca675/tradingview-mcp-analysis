export function riskControl({

    drawdown,

    losingStreak

}) {

    let riskPercent =
        1;

    let tradingAllowed =
        true;

    if (
        drawdown >= 10
    ) {

        riskPercent =
            0.5;
    }

    if (
        drawdown >= 20
    ) {

        riskPercent =
            0.25;
    }

    if (
        losingStreak >= 5
    ) {

        tradingAllowed =
            false;
    }

    return {

        riskPercent,

        tradingAllowed
    };
}