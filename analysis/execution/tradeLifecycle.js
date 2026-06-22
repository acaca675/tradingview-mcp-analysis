export function evaluateLifecycle({

    position,

    currentPrice

}) {

    if (

        position.direction ===
        "BUY"

    ) {

        if (

            currentPrice <=
            position.stopLoss

        ) {

            return "STOP_LOSS";
        }

        if (

            currentPrice >=
            position.takeProfit

        ) {

            return "TAKE_PROFIT";
        }
    }

    else {

        if (

            currentPrice >=
            position.stopLoss

        ) {

            return "STOP_LOSS";
        }

        if (

            currentPrice <=
            position.takeProfit

        ) {

            return "TAKE_PROFIT";
        }
    }

    return "HOLD";
}