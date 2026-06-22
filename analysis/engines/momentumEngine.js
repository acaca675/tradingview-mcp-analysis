export function analyzeMomentum(
    bars = []
) {

    if (
        !Array.isArray(bars)
        ||
        bars.length < 15
    ) {

        return {
            state: "UNKNOWN",
            score: 0,
            roc: 0
        };
    }

    const current =
        Number(
            bars[bars.length - 1].close
        );

    const previous =
        Number(
            bars[bars.length - 11].close
        );

    const roc =
        (
            (
                current -
                previous
            )
            /
            previous
        ) * 100;

    let state =
        "NEUTRAL";

    let score =
        50;

    if (roc > 5) {

        state =
            "STRONG_BULLISH";

        score = 90;
    }

    else if (roc > 2) {

        state =
            "BULLISH";

        score = 75;
    }

    else if (roc < -5) {

        state =
            "STRONG_BEARISH";

        score = 90;
    }

    else if (roc < -2) {

        state =
            "BEARISH";

        score = 75;
    }

    return {

        state,

        score,

        roc:
            Number(
                roc.toFixed(2)
            )
    };
}