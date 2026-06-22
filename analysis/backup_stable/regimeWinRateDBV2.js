import fs from "fs";

export function analyzeRegimeV2() {

    const trades =
        JSON.parse(

            fs.readFileSync(

                "./trade_memory.json",

                "utf8"
            )
        );

    const db = {};

    for (
        const trade
        of trades
    ) {

        const key =
            trade.regime;

        if (
            !db[key]
        ) {

            db[key] = {

                trades: 0,

                wins: 0,

                pnl: 0
            };
        }

        db[key].trades++;

        if (
            trade.success
        ) {

            db[key].wins++;
        }

        db[key].pnl +=
            trade.pnl;
    }

    return Object
        .entries(db)

        .map(

            ([regime,data]) => ({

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
                        )

                        .toFixed(2)
                    ),

                avgPnL:

                    Number(

                        (
                            data.pnl /

                            data.trades
                        )

                        .toFixed(2)
                    ),

                totalPnL:

                    Number(
                        data.pnl
                            .toFixed(2)
                    )
            })
        );
}