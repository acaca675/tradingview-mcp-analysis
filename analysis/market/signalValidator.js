export function validateSignal({

    structure,

    volume,

    confidence,

    rr

}) {

    if (

        confidence < 70

    ) {

        return {

            decision:
                "NO_TRADE",

            reason:
                "LOW_CONFIDENCE"
        };
    }

    if (

        volume.state ===
        "LOW"

    ) {

        return {

            decision:
                "NO_TRADE",

            reason:
                "LOW_VOLUME"
        };
    }

    if (

        rr < 2

    ) {

        return {

            decision:
                "NO_TRADE",

            reason:
                "BAD_RR"
        };
    }

    if (

        structure.trend ===
        "BULLISH"

    ) {

        return {

            decision:
                "BUY",

            reason:
                "VALID_SETUP"
        };
    }

    if (

        structure.trend ===
        "BEARISH"

    ) {

        return {

            decision:
                "SELL",

            reason:
                "VALID_SETUP"
        };
    }

    return {

        decision:
            "NO_TRADE",

        reason:
            "RANGING_MARKET"
    };
}