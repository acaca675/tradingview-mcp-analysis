export function validateCapital({

    capital,

    riskPercent,

    drawdown

}) {

    let valid =
        true;

    let warning =
        "OK";

    if (

        riskPercent >
        2

    ) {

        valid = false;

        warning =
            "Risk Too High";
    }

    if (

        drawdown >
        20

    ) {

        valid = false;

        warning =
            "Max Drawdown Exceeded";
    }

    return {

        capital,

        riskPercent,

        drawdown,

        valid,

        warning
    };
}