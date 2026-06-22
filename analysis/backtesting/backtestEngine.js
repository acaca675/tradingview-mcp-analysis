export function backtestTrade({

    entry,

    stopLoss,

    takeProfit,

    futureBars,

    direction

}) {

    if (
        !futureBars ||
        futureBars.length === 0
    ) {

        return {
            result: "NO_DATA"
        };
    }

    for (const bar of futureBars) {

        // ==================
        // SELL
        // ==================

        if (direction === "SELL") {

            if (
                bar.low <= takeProfit
            ) {

                return {
                    result: "WIN"
                };
            }

            if (
                bar.high >= stopLoss
            ) {

                return {
                    result: "LOSS"
                };
            }
        }

        // ==================
        // BUY
        // ==================

        if (direction === "BUY") {

            if (
                bar.high >= takeProfit
            ) {

                return {
                    result: "WIN"
                };
            }

            if (
                bar.low <= stopLoss
            ) {

                return {
                    result: "LOSS"
                };
            }
        }
    }

    return {
        result: "OPEN"
    };
}