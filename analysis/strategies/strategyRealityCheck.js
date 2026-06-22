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

const grossProfit =
    wins.reduce(
        (s,t) =>
            s + t.netPnL,
        0
    );

const losses =
    trades.filter(
        t => t.netPnL <= 0
    );

const grossLoss =
    Math.abs(

        losses.reduce(
            (s,t) =>
                s + t.netPnL,
            0
        )
    );

const pf =
    grossProfit /
    grossLoss;

console.log("");
console.log(
"STRATEGY REALITY CHECK"
);
console.log("");

console.table([{

    trades:
        trades.length,

    profitFactor:
        Number(
            pf.toFixed(2)
        ),

    winRate:
        Number(

            (
                wins.length /
                trades.length
            ) * 100

        ).toFixed(2)
}]);