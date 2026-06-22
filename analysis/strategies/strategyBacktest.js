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

let trades = 0;

// ======================================
// SIMPLE EMA SIMULATION
// ======================================

function getEMA(
    bars,
    index,
    period
) {

    if (
        index < period
    ) {
        return null;
    }

    let sum = 0;

    for (
        let i = index - period;
        i < index;
        i++
    ) {

        sum += bars[i].close;
    }

    return sum / period;
}

// ======================================
// BACKTEST LOOP
// ======================================

for (
    let i = 50;
    i < bars.length - 40;
    i++
) {

    const ema9 =
        getEMA(
            bars,
            i,
            9
        );

    const ema21 =
        getEMA(
            bars,
            i,
            21
        );

    const ema50 =
        getEMA(
            bars,
            i,
            50
        );

    if (
        ema9 === null ||
        ema21 === null ||
        ema50 === null
    ) {
        continue;
    }

    let direction =
        null;

    // ==========================
    // BUY SETUP
    // ==========================

    if (

        ema9 >
        ema21 &&

        ema21 >
        ema50

    ) {

        direction =
            "BUY";
    }

    // ==========================
    // SELL SETUP
    // ==========================

    else if (

        ema9 <
        ema21 &&

        ema21 <
        ema50

    ) {

        direction =
            "SELL";
    }

    if (!direction) {
        continue;
    }

    trades++;

    const entry =
        bars[i].close;

    let stopLoss;
    let takeProfit;

    if (
        direction === "BUY"
    ) {

        stopLoss =
            entry * 0.99;

        takeProfit =
            entry * 1.02;
    }

    else {

        stopLoss =
            entry * 1.01;

        takeProfit =
            entry * 0.98;
    }

    const futureBars =
        bars.slice(
            i + 1,
            i + 41
        );

    const result =
        backtestTrade({

            direction,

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

// ======================================
// REPORT
// ======================================

const totalClosed =
    wins + losses;

const winRate =
    totalClosed > 0

        ? (
            wins /
            totalClosed *
            100
        ).toFixed(2)

        : 0;

console.log("");

console.log(
"===================================="
);

console.log(
"EMA STRATEGY BACKTEST"
);

console.log(
"===================================="
);

console.log({

    trades,

    wins,

    losses,

    opens,

    totalClosed,

    winRate:
        `${winRate}%`
});

console.log("");