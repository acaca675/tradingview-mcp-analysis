export function checkExit({

    position,

    currentPrice,

    confidence

}) {

    if (

        confidence < 40

    ) {

        return {

            exit: true,

            reason:
                "LOW_CONFIDENCE"
        };
    }

    if (

        position.direction ===
        "BUY"

    ) {

        if (

            currentPrice <=
            position.stopLoss

        ) {

            return {

                exit: true,

                reason:
                    "STOP_LOSS"
            };
        }

        if (

            currentPrice >=
            position.takeProfit

        ) {

            return {

                exit: true,

                reason:
                    "TAKE_PROFIT"
            };
        }
    }

    return {

        exit: false,

        reason:
            "HOLD"
    };
}