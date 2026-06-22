export function validateSignalV2({

    structure,

    momentum,

    confidence,

    volume,

    rr

}) {

    if (
        confidence <
        75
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

        &&

        momentum.state
            .includes(
                "BULLISH"
            )

    ) {

        return {

            decision:
                "BUY",

            reason:
                "ALIGNED"
        };
    }

    if (

        structure.trend ===
        "BEARISH"

        &&

        momentum.state
            .includes(
                "BEARISH"
            )

    ) {

        return {

            decision:
                "SELL",

            reason:
                "ALIGNED"
        };
    }

    return {

        decision:
            "NO_TRADE",

        reason:
            "NO_ALIGNMENT"
    };
}