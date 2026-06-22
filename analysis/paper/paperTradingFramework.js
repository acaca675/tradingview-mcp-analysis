import {
    openTrade,
    hasOpenTrade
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

    /*
    Only BUY signals
    */

    if (
        decision !== "BUY"
    ) {

        return {

            action:
                "NO_TRADE"
        };
    }

    /*
    Confidence filter
    */

    if (
        confidence < 70
    ) {

        return {

            action:
                "LOW_CONFIDENCE"
        };
    }

    /*
    Prevent duplicate trades
    */

    if (
        hasOpenTrade(symbol)
    ) {

        return {

            action:
                "ALREADY_OPEN",

            symbol
        };
    }

    /*
    Open new trade
    */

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

        const result =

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
            });

        results.push(
            result
        );
    }

    return results;
}