import fs from "fs";

const trades = JSON.parse(

    fs.readFileSync(
        "./data/trade_memory.json",
        "utf8"
    )
);

const regimes = {};

for (const trade of trades) {

    const regime =
        trade.regime ||
        "UNKNOWN";

    if (!regimes[regime]) {

        regimes[regime] = {

            trades: 0,
            wins: 0,
            losses: 0,
            totalPnL: 0,
            grossProfit: 0,
            grossLoss: 0
        };
    }

    const r =
        regimes[regime];

    r.trades++;

    r.totalPnL +=
        trade.pnl;

    if (trade.pnl > 0) {

        r.wins++;

        r.grossProfit +=
            trade.pnl;

    } else {

        r.losses++;

        r.grossLoss +=
            Math.abs(
                trade.pnl
            );
    }
}

const report =
    Object.entries(
        regimes
    ).map(

        ([regime, stats]) => {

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

                regime,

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
"REGIME AUDIT"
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
"BEST REGIME"
);

console.log(
best
);

console.log("");