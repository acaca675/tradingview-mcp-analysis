import fs from "fs";

const raw =
    fs.readFileSync(
        "./data/BTCUSD.json",
        "utf8"
    );

const data =
    JSON.parse(raw);

const bars =
    data.bars;

const trades = [];

for (
    let i = 50;
    i < bars.length - 10;
    i++
) {

    const entry =
        bars[i].close;

    const exit =
        bars[i + 5].close;

    const slippage =
        (
            Math.random() *
            0.2
        );

    const commission =
        0.1;

    const spread =
        0.05;

    const grossPnL =
        (
            (
                exit -
                entry
            ) /
            entry
        ) * 100;

    const netPnL =
        grossPnL
        -
        slippage
        -
        commission
        -
        spread;

    trades.push({

        entry,

        exit,

        grossPnL:
            Number(
                grossPnL.toFixed(2)
            ),

        netPnL:
            Number(
                netPnL.toFixed(2)
            ),

        success:
            netPnL > 0
    });
}

fs.writeFileSync(

    "./data/trade_memory_v3.json",

    JSON.stringify(
        trades,
        null,
        2
    )
);

console.log("");
console.log(
"TRADE SIMULATOR V3"
);
console.log(
"Trades:",
trades.length
);
console.log("");