import {
    openTrade
}
from "./paperTradeManager.js";

export function processSignal({

    symbol,

    decision,

    confidence,

    entry,

    stopLoss,

    takeProfit

}) {

    if (
        decision !== "BUY"
    ) {

        return {
            action:
                "NO_TRADE"
        };
    }

    if (
        confidence < 70
    ) {

        return {
            action:
                "LOW_CONFIDENCE"
        };
    }

    return openTrade({

        symbol,

        direction:
            "BUY",

        entry,

        stopLoss,

        takeProfit,

        size: 1
    });
}

export function runPaperTradingFramework({
    trades = []
}) {

    const results = [];

    for (
        const trade
        of trades
    ) {

        results.push(

            processSignal({

                symbol:
                    trade.symbol,

                decision:
                    trade.direction,

                confidence:
                    trade.confidence,

                entry:
                    trade.entry,

                stopLoss:
                    trade.stopLoss,

                takeProfit:
                    trade.takeProfit
            })
        );
    }

    return results;
}