export function checkExit(trade, currentPrice) {

    if (trade.status !== "OPEN") {
        return null;
    }

    if (trade.direction === "BUY") {

        if (currentPrice >= trade.takeProfit) {

            return {
                reason: "TAKE_PROFIT",
                exitPrice: currentPrice
            };
        }

        if (currentPrice <= trade.stopLoss) {

            return {
                reason: "STOP_LOSS",
                exitPrice: currentPrice
            };
        }
    }

    if (trade.direction === "SELL") {

        if (currentPrice <= trade.takeProfit) {

            return {
                reason: "TAKE_PROFIT",
                exitPrice: currentPrice
            };
        }

        if (currentPrice >= trade.stopLoss) {

            return {
                reason: "STOP_LOSS",
                exitPrice: currentPrice
            };
        }
    }

    return null;
}