export function runStrategy({

    strategy,

    closes

}) {

    const current =
        closes[
            closes.length - 1
        ];

    const previous =
        closes[
            closes.length - 2
        ];

    switch (
        strategy
    ) {

        case "EMA_TREND":

            return {

                signal:

                    current >
                    previous

                        ? "BUY"

                        : "SELL",

                confidence:
                    80
            };

        case "MEAN_REVERSION":

            return {

                signal:

                    current <
                    previous

                        ? "BUY"

                        : "SELL",

                confidence:
                    70
            };

        case "BREAKOUT":

            return {

                signal:
                    "BUY",

                confidence:
                    90
            };

        default:

            return {

                signal:
                    "NO_TRADE",

                confidence:
                    0
            };
    }
}