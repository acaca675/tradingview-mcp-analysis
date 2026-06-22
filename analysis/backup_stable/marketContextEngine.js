export function analyzeMarketContext({

    trend,

    sr

}) {

    let context =
        "NEUTRAL";

    let bias =
        "WAIT";

    if (

        trend ===
        "BULLISH"

        &&

        sr.distanceToSupport <
        3

    ) {

        context =
            "BULLISH_AT_SUPPORT";

        bias =
            "BUY";
    }

    else if (

        trend ===
        "BULLISH"

        &&

        sr.distanceToResistance <
        3

    ) {

        context =
            "BULLISH_AT_RESISTANCE";

        bias =
            "WAIT";
    }

    else if (

        trend ===
        "BEARISH"

        &&

        sr.distanceToResistance <
        3

    ) {

        context =
            "BEARISH_AT_RESISTANCE";

        bias =
            "SELL";
    }

    else if (

        trend ===
        "BEARISH"

        &&

        sr.distanceToSupport <
        3

    ) {

        context =
            "BEARISH_AT_SUPPORT";

        bias =
            "WAIT";
    }

    return {

        context,

        bias
    };
}