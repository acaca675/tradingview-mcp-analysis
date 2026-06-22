import {
    loadTrades
}
from "./tradeDatabase.js";

export function reviewPerformance() {

    const trades =
        loadTrades();

    const byStrategy = {};

    for (
        const trade
        of trades
    ) {

        const key =
            trade.strategy ||
            "UNKNOWN";

        if (
            !byStrategy[key]
        ) {

            byStrategy[key] = {

                trades: 0,

                wins: 0,

                pnl: 0
            };
        }

        byStrategy[key]
            .trades++;

        if (
            trade.pnl > 0
        ) {

            byStrategy[key]
                .wins++;
        }

        byStrategy[key]
            .pnl +=
            trade.pnl;
    }

    return Object.entries(
        byStrategy
    ).map(

        ([strategy,data]) => ({

            strategy,

            trades:
                data.trades,

            winRate:
                Number(

                    (
                        data.wins /
                        data.trades
                    ) * 100

                ).toFixed(2),

            totalPnL:
                Number(
                    data.pnl.toFixed(2)
                )
        })
    );
}