export function analyzeEquity(
    equityCurve
) {

    const start =
        equityCurve[0];

    const end =
        equityCurve[
            equityCurve.length - 1
        ];

    const totalReturn =
        (
            (
                end - start
            ) /
            start
        ) * 100;

    let wins = 0;

    for (
        let i = 1;
        i < equityCurve.length;
        i++
    ) {

        if (
            equityCurve[i] >
            equityCurve[i - 1]
        ) {

            wins++;
        }
    }

    const stability =
        (
            wins /
            (
                equityCurve.length - 1
            )
        ) * 100;

    let slope =
        "SIDEWAYS";

    if (
        totalReturn > 5
    ) {

        slope =
            "UPTREND";
    }

    else if (
        totalReturn < -5
    ) {

        slope =
            "DOWNTREND";
    }

    return {

        slope,

        totalReturn:
            Number(
                totalReturn.toFixed(
                    2
                )
            ),

        stability:
            Number(
                stability.toFixed(
                    2
                )
            )
    };
}