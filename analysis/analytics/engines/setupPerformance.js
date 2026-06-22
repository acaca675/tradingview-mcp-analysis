import {
    loadTrades
}
from "./tradeDatabase.js";

export function setupPerformance() {

    const trades =
        loadTrades();

    const stats = {};

    for (
        const t
        of trades
    ) {

        const setup =
            t.setup ||
            "UNKNOWN";

        if (
            !stats[setup]
        ) {

            stats[setup] = {

                trades: 0,

                wins: 0,

                pnl: 0
            };
        }

        stats[setup].trades++;

        if (
            t.pnl > 0
        ) {

            stats[setup].wins++;
        }

        stats[setup].pnl +=
            t.pnl;
    }

    return Object
        .entries(stats)
        .map(
            ([setup,s]) => ({

                setup,

                trades:
                    s.trades,

                winRate:
                    Number(
                        (
                            s.wins /
                            s.trades *
                            100
                        ).toFixed(2)
                    ),

                pnl:
                    Number(
                        s.pnl.toFixed(2)
                    )
            })
        )
        .sort(
            (a,b)=>
            b.pnl - a.pnl
        );
}