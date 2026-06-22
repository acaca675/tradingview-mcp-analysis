import fs from "fs";

export function analyzeStrategyWinRate() {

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

        const strategy =
            trade.strategy;

        if (
            !stats[
                strategy
            ]
        ) {

            stats[
                strategy
            ] = {

                trades: 0,

                wins: 0,

                pnl: 0
            };
        }

        stats[
            strategy
        ].trades++;

        if (
            trade.success
        ) {

            stats[
                strategy
            ].wins++;
        }

        stats[
            strategy
        ].pnl +=
            trade.pnl;
    }

    const results = [];

    for (
        const strategy
        in stats
    ) {

        const data =
            stats[
                strategy
            ];

        results.push({

            strategy,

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