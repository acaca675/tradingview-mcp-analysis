import fs from "fs";

export function analyzeStrategyV2() {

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
            trade.strategy;

        if (
            !db[key]
        ) {

            db[key] = {

                trades: 0,

                wins: 0,

                pnl: 0,

                grossProfit: 0,

                grossLoss: 0
            };
        }

        db[key].trades++;

        if (
            trade.success
        ) {

            db[key].wins++;

            db[key]
                .grossProfit +=
                trade.pnl;
        }

        else {

            db[key]
                .grossLoss +=
                Math.abs(
                    trade.pnl
                );
        }

        db[key].pnl +=
            trade.pnl;
    }

    return Object
        .entries(db)

        .map(

            ([strategy,data]) => {

                const profitFactor =

                    data.grossLoss === 0

                    ? 999

                    :

                    data.grossProfit /

                    data.grossLoss;

                return {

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
                            )

                            .toFixed(2)
                        ),

                    profitFactor:

                        Number(

                            profitFactor
                                .toFixed(2)
                        ),

                    totalPnL:

                        Number(
                            data.pnl
                                .toFixed(2)
                        )
                };
            }
        );
}