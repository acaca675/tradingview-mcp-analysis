import {
    loadSignals
}
from "./signalTracker.js";

export function analyzeSignals() {

    const signals =
        loadSignals();

    const stats = {};

    for (
        const signal
        of signals
    ) {

        const key =
            signal.symbol;

        if (
            !stats[key]
        ) {

            stats[key] = {

                total: 0,

                wins: 0,

                pnl: 0
            };
        }

        stats[key].total++;

        if (
            signal.pnl > 0
        ) {

            stats[key].wins++;
        }

        stats[key].pnl +=
            signal.pnl;
    }

    return Object.entries(
        stats
    ).map(

        ([symbol,data]) => ({

            symbol,

            totalSignals:
                data.total,

            winRate:

                Number(

                    (
                        data.wins /
                        data.total
                    ) * 100
                )
                .toFixed(2),

            totalPnL:

                Number(

                    data.pnl
                    .toFixed(2)
                )
        })
    );
}