import fs from "fs";

const trades = JSON.parse(
    fs.readFileSync(
        "./data/trade_memory_v2.json",
        "utf8"
    )
);

const strategyStats = {};

for (const trade of trades) {

    const key =
        trade.strategy;

    if (
        !strategyStats[key]
    ) {

        strategyStats[key] = {

            trades: 0,

            wins: 0,

            pnl: 0
        };
    }

    strategyStats[key]
        .trades++;

    if (
        trade.pnl > 0
    ) {

        strategyStats[key]
            .wins++;
    }

    strategyStats[key]
        .pnl += trade.pnl;
}

const report =
    Object.entries(
        strategyStats
    ).map(
        ([strategy,data]) => ({

            strategy,

            trades:
                data.trades,

            winRate:
                (
                    data.wins /
                    data.trades *
                    100
                ).toFixed(2),

            totalPnL:
                data.pnl.toFixed(2)
        })
    );

console.log("");

console.log(
"===================================="
);

console.log(
"TRADE INTELLIGENCE"
);

console.log(
"===================================="
);

console.table(report);