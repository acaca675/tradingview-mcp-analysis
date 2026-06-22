import fs from "fs";

export function rotateStrategy() {

    const trades =
        JSON.parse(
            fs.readFileSync(
                "./data/trade_memory.json",
                "utf8"
            )
        );

    const stats = {};

    for (const t of trades) {

        if (!stats[t.strategy]) {

            stats[t.strategy] = {

                trades: 0,
                wins: 0
            };
        }

        stats[t.strategy].trades++;

        if (t.pnl > 0)
            stats[t.strategy].wins++;
    }

    const result =
        Object.entries(stats).map(

            ([strategy, s]) => ({

                strategy,

                winRate:

                    (
                        s.wins /
                        s.trades
                    ) * 100
            })
        );

    result.sort(
        (a,b)=>
            b.winRate -
            a.winRate
    );

    return {

        activeStrategy:
            result[0],

        ranking:
            result
    };
}