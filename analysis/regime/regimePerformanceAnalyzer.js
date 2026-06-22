import fs from "fs";

export function analyzeRegimePerformance() {

    const trades =
        JSON.parse(
            fs.readFileSync(
                "./data/trade_memory.json",
                "utf8"
            )
        );

    const stats = {};

    for (const t of trades) {

        if (!stats[t.regime]) {

            stats[t.regime] = {

                trades: 0,
                wins: 0,
                pnl: 0
            };
        }

        stats[t.regime].trades++;

        if (t.pnl > 0)
            stats[t.regime].wins++;

        stats[t.regime].pnl += t.pnl;
    }

    return Object.entries(stats).map(

        ([regime, s]) => ({

            regime,

            trades: s.trades,

            winRate:
                Number(
                    (
                        s.wins /
                        s.trades *
                        100
                    ).toFixed(2)
                ),

            totalPnL:
                Number(
                    s.pnl.toFixed(2)
                )
        })
    );
}