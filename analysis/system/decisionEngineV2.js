export function makeDecision({

    confidence,

    contextScore,

    trend,

    rr

}) {

    if (

        confidence >= 85

        &&

        contextScore >= 85

        &&

        rr >= 2

    ) {

        return {

            decision:
                "STRONG_BUY",

            grade:
                "A+"
        };
    }

    if (

        confidence >= 75

        &&

        contextScore >= 70

        &&

        rr >= 2

    ) {

        return {

            decision:
                "BUY",

            grade:
                "A"
        };
    }

    if (

        confidence >= 60

    ) {

        return {

            decision:
                "WATCHLIST",

            grade:
                "B"
        };
    }

    if (

        trend ===
        "BEARISH"

    ) {

        return {

            decision:
                "SELL",

            grade:
                "C"
        };
    }

    return {

        decision:
            "NO_TRADE",

            grade:
                "D"
        };
}