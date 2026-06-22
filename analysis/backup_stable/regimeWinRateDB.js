import fs from "fs";

export function analyzeRegimeWinRate() {

    const trades =
        JSON.parse(

            fs.readFileSync(

                "./trade_memory.json",

                "utf8"
            )
        );

    const stats = {};

    for (
        const trade
        of trades
    ) {

        const regime =
            trade.regime;

        if (
            !stats[regime]
        ) {

            stats[regime] = {

                trades: 0,

                wins: 0,

                pnl: 0
            };
        }

        stats[
            regime
        ].trades++;

        if (
            trade.success
        ) {

            stats[
                regime
            ].wins++;
        }

        stats[
            regime
        ].pnl +=
            trade.pnl;
    }

    const results = [];

    for (
        const regime
        in stats
    ) {

        const data =
            stats[regime];

        results.push({

            regime,

            trades:
                data.trades,

            wins:
                data.wins,

            winRate:
                Number(

                    (
                        data.wins /
                        data.trades *
                        100
                    ).toFixed(
                        2
                    )
                ),

            totalPnL:
                Number(
                    data.pnl.toFixed(
                        2
                    )
                )
        });
    }

    return results.sort(

        (a,b)=>

            b.winRate -
            a.winRate
    );
}