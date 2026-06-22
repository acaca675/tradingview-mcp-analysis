import {
    getTrades
}
from "./paperTradeManager.js";

export function trackPositions(
    prices
) {

    const trades =
        getTrades();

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