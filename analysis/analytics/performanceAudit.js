import fs from "fs";

const raw =
    fs.readFileSync(
        "./data/trade_memory_v3.json",
        "utf8"
    );

const trades =
    JSON.parse(raw);

const wins =
    trades.filter(
        t => t.netPnL > 0
    );

const losses =
    trades.filter(
        t => t.netPnL <= 0
    );

const winRate =
    (
        wins.length /
        trades.length
    ) * 100;

const avgWin =
    wins.reduce(
        (s,t) =>
            s + t.netPnL,
        0
    ) /
    wins.length;

const avgLoss =
    Math.abs(

        losses.reduce(
            (s,t) =>
                s + t.netPnL,
            0
        ) /
        losses.length
    );

const expectancy =

    (
        winRate / 100
    ) * avgWin

    -

    (
        (
            100 -
            winRate
        ) / 100
    ) * avgLoss;

console.log("");

console.log(
"===================================="
);

console.log(
"PERFORMANCE AUDIT"
);

console.log(
"===================================="
);

console.table([{

    trades:
        trades.length,

    winRate:
        Number(
            winRate.toFixed(2)
        ),

    avgWin:
        Number(
            avgWin.toFixed(2)
        ),

    avgLoss:
        Number(
            avgLoss.toFixed(2)
        ),

    expectancy:
        Number(
            expectancy.toFixed(2)
        )
}]);

console.log("");