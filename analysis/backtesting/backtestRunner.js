import fs from "fs";

import {
    backtestTrade
}
from "./backtestEngine.js";

const raw =
    fs.readFileSync(
        "./btc_ohlcv_clean.json",
        "utf8"
    );

const data =
    JSON.parse(raw);

const bars =
    data.bars;

let wins = 0;
let losses = 0;
let opens = 0;

for (
    let i = 20;
    i < bars.length - 20;
    i++
) {

    const current =
        bars[i];

    const futureBars =
        bars.slice(
            i + 1,
            i + 21
        );

    const entry =
        current.close;

    const stopLoss =
        entry * 1.01;

    const takeProfit =
        entry * 0.98;

    const result =
        backtestTrade({

            direction:
                "SELL",

            entry,

            stopLoss,

            takeProfit,

            futureBars
        });

    if (
        result.result ===
        "WIN"
    ) {
        wins++;
    }

    else if (
        result.result ===
        "LOSS"
    ) {
        losses++;
    }

    else {
        opens++;
    }
}

const total =
    wins +
    losses;

const winRate =
    total > 0
        ? (
            wins /
            total *
            100
        ).toFixed(2)
        : 0;

console.log("");

console.log(
"=============================="
);

console.log(
"BACKTEST RESULT"
);

console.log(
"=============================="
);

console.log({

    wins,

    losses,

    opens,

    totalTrades:
        total,

    winRate:
        `${winRate}%`
});

console.log("");