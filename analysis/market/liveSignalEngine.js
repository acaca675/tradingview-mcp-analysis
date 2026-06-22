export function generateSignal(
    bars
) {

    if (
        bars.length < 20
    ) {

        return {
            signal:
                "NO_DATA"
        };
    }

    const current =
        bars[
            bars.length - 1
        ].close;

    const previous =
        bars[
            bars.length - 2
        ].close;

    if (
        current >
        previous
    ) {

        return {

            signal:
                "BUY",

            confidence:
                60
        };
    }

    if (
        current <
        previous
    ) {

        return {

            signal:
                "SELL",

            confidence:
                60
        };
    }

    return {

        signal:
            "HOLD",

        confidence:
            50
    };
}