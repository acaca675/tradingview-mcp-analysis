import fs from "fs";

const trades = JSON.parse(
    fs.readFileSync(
        "./data/trade_memory_v2.json",
        "utf8"
    )
);

const totalTrades =
    trades.length;

const winners =
    trades.filter(
        t => t.pnl > 0
    ).length;

const losers =
    trades.filter(
        t => t.pnl <= 0
    ).length;

const avgPnL =
    trades.reduce(
        (s,t)=>s+t.pnl,
        0
    ) / totalTrades;

const symbols =
[
    ...new Set(
        trades.map(
            t => t.symbol
        )
    )
];

console.log("");

console.log(
"===================================="
);

console.log(
"TRADE DATABASE AUDIT"
);

console.log(
"===================================="
);

console.table([{

    totalTrades,

    winners,

    losers,

    winRate:
        (
            winners /
            totalTrades *
            100
        ).toFixed(2),

    avgPnL:
        avgPnL.toFixed(2),

    symbols:
        symbols.length
}]);