import { loadTrades }
from "./tradeDatabaseV2.js";

const trades =
    loadTrades();

const setups = {};

for (
    const trade
    of trades
) {

    const setup =
        trade.setup ||
        "UNKNOWN";

    if (
        !setups[setup]
    ) {

        setups[setup] = {

            trades: 0,

            wins: 0,

            pnl: 0
        };
    }

    setups[setup].trades++;

    if (
        trade.pnl > 0
    ) {

        setups[setup].wins++;
    }

    setups[setup].pnl +=
        trade.pnl;
}

const report =
    Object.entries(
        setups
    ).map(

        ([name,data]) => ({

            setup: name,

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
    );

console.table(
    report
);