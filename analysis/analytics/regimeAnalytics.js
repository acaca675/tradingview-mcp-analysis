import { loadTrades }
from "./tradeDatabaseV2.js";

const trades =
    loadTrades();

const regimes = {};

for (
    const trade
    of trades
) {

    const regime =
        trade.regime ||
        "UNKNOWN";

    if (
        !regimes[regime]
    ) {

        regimes[regime] = {

            trades: 0,

            wins: 0,

            pnl: 0
        };
    }

    regimes[regime].trades++;

    if (
        trade.pnl > 0
    ) {

        regimes[regime].wins++;
    }

    regimes[regime].pnl +=
        trade.pnl;
}

console.table(

    Object.entries(
        regimes
    ).map(

        ([name,data]) => ({

            regime: name,

            trades:
                data.trades,

            winRate:
                Number(

                    (
                        data.wins /
                        data.trades
                    ) * 100

                .toFixed(2)
                ),

            pnl:
                Number(
                    data.pnl.toFixed(2)
                )
        })
    )
);