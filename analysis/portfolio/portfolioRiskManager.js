export function portfolioRiskManager({

    heat,

    drawdown,

    activePositions

}) {

    let status =
        "SAFE";

    let recommendation =
        "NORMAL";

    if (
        heat > 5
    ) {

        status =
            "WARNING";

        recommendation =
            "REDUCE_EXPOSURE";
    }

    if (
        drawdown > 10
    ) {

        status =
            "DANGER";

        recommendation =
            "CUT_RISK";
    }

    if (
        activePositions > 10
    ) {

        recommendation =
            "TOO_MANY_POSITIONS";
    }

    return {

        status,

        recommendation
    };
}