import fs from "fs";

const raw =
    fs.readFileSync(
        "./data/trade_memory.json",
        "utf8"
    );

const trades =
    JSON.parse(raw);

const regimes =
    {};

for (
    const trade
    of trades
) {

    if (
        !regimes[
            trade.regime
        ]
    ) {

        regimes[
            trade.regime
        ] = [];
    }

    regimes[
        trade.regime
    ].push(
        trade
    );
}

const report = [];

for (
    const regime
    in regimes
) {

    const subset =
        regimes[
            regime
        ];

    const wins =
        subset.filter(
            t =>
                t.pnl > 0
        );

    const totalPnL =
        subset.reduce(
            (s,t) =>
                s + t.pnl,
            0
        );

    report.push({

        regime,

        trades:
            subset.length,

        winRate:

            Number(

                (
                    wins.length /
                    subset.length
                ) * 100

            ).toFixed(2),

        totalPnL:
            Number(
                totalPnL.toFixed(2)
            )
    });
}

console.log("");
console.log(
"REGIME REALITY CHECK"
);
console.log("");

console.table(
    report
);