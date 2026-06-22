import {
    getTrades
}
from "./paperTradeManager.js";

import {
    checkExit
}
from "../execution/exitEngine.js";

import {
    closeTrade
}
from "../execution/closeTradeEngine.js";

export function trackPositions(
    prices
) {

    const trades =
    getTrades({

        status:
            "OPEN"
    });

    return trades.map(
        trade => {

            const current =
                prices[
                    trade.symbol
                ];

            let pnl = 0;

            if (
                trade.direction ===
                "BUY"
            ) {

                pnl =
                    (
                        (
                            current -
                            trade.entry
                        ) /
                        trade.entry
                    ) * 100;
            }

            /*
            EXIT CHECK
            */

            const exitSignal =
                checkExit(
                    trade,
                    current
                );

            if (
                exitSignal
            ) {

                closeTrade({

                    tradeId:
                        trade.id,

                    exitPrice:
                        exitSignal.exitPrice,

                    reason:
                        exitSignal.reason
                });
            }

            return {

                ...trade,

                currentPrice:
                    current,

                pnl:
                    Number(
                        pnl.toFixed(2)
                    )
            };
        }
    );
}

export function updatePaperPositions({
    latestPrices
}) {

    return trackPositions(
        latestPrices
    );
}