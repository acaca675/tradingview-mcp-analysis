import fs from "fs";

const raw =
    fs.readFileSync(
        "./BTCUSD.json",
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

    const current =
        bars[i];

    const previous =
        bars[i - 1];

    let strategy =
        "MEAN_REVERSION";

    let direction =
        "BUY";

    if (
        current.close >
        previous.close
    ) {

        strategy =
            "EMA_TREND";

        direction =
            "BUY";
    }

    else {

        strategy =
            "BREAKOUT";

        direction =
            "SELL";
    }

    const entry =
        current.close;

    const exit =
        bars[i + 5].close;

    let pnl;

    if (
        direction === "BUY"
    ) {

        pnl =
            (
                (
                    exit -
                    entry
                ) /
                entry
            ) * 100;
    }

    else {

        pnl =
            (
                (
                    entry -
                    exit
                ) /
                entry
            ) * 100;
    }

    trades.push({

        strategy,

        direction,

        entry,

        exit,

        pnl:
            Number(
                pnl.toFixed(2)
            ),

        success:
            pnl > 0
    });
}

fs.writeFileSync(

    "./trade_memory_v2.json",

    JSON.stringify(

        trades,

        null,

        2
    )
);

console.log("");

console.log(
"TRADE SIMULATOR V2"
);

console.log(
"Trades:",
trades.length
);

console.log("");