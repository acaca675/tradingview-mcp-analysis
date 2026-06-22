import fs from "fs";

const trades = JSON.parse(
    fs.readFileSync(
        "./data/trade_memory.json",
        "utf8"
    )
);

const strategies = {};

for (const trade of trades) {

    const name =
        trade.strategy ||
        "UNKNOWN";

    if (!strategies[name]) {

        strategies[name] = {

            trades: 0,
            wins: 0,
            losses: 0,
            totalPnL: 0,
            grossProfit: 0,
            grossLoss: 0
        };
    }

    const s =
        strategies[name];

    s.trades++;

    s.totalPnL +=
        trade.pnl;

    if (trade.pnl > 0) {

        s.wins++;

        s.grossProfit +=
            trade.pnl;

    } else {

        s.losses++;

        s.grossLoss +=
            Math.abs(
                trade.pnl
            );
    }
}

const report =
    Object.entries(
        strategies
    ).map(

        ([strategy, stats]) => {

            const winRate =

                (
                    stats.wins /
                    stats.trades
                ) * 100;

            const profitFactor =

                stats.grossLoss === 0

                ?

                999

                :

                stats.grossProfit /
                stats.grossLoss;

            return {

                strategy,

                trades:
                    stats.trades,

                wins:
                    stats.wins,

                losses:
                    stats.losses,

                winRate:
                    Number(
                        winRate.toFixed(2)
                    ),

                profitFactor:
                    Number(
                        profitFactor.toFixed(2)
                    ),

                totalPnL:
                    Number(
                        stats.totalPnL.toFixed(2)
                    )
            };
        }
    );

report.sort(
    (a,b) =>
        b.totalPnL -
        a.totalPnL
);

console.log("");
console.log(
"===================================="
);
console.log(
"STRATEGY AUDIT"
);
console.log(
"===================================="
);
console.log("");

console.table(
    report
);

console.log("");

const best =
    report[0];

console.log(
"BEST STRATEGY"
);

console.log(
best
);

console.log("");