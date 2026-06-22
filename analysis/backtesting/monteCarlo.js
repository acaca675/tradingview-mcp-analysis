import {
    getJournal
}
from "./tradeJournal.js";

// =====================
// SHUFFLE
// =====================

function shuffle(
    array
) {

    const arr =
        [...array];

    for (
        let i =
            arr.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() *
                (i + 1)
            );

        [
            arr[i],
            arr[j]
        ] = [
            arr[j],
            arr[i]
        ];
    }

    return arr;
}

// =====================
// DRAWDOWN
// =====================

function calculateDrawdown(
    trades
) {

    let equity = 0;

    let peak = 0;

    let maxDrawdown = 0;

    for (
        const trade
        of trades
    ) {

        equity +=
            trade.pnl;

        if (
            equity > peak
        ) {

            peak =
                equity;
        }

        const drawdown =
            peak -
            equity;

        if (
            drawdown >
            maxDrawdown
        ) {

            maxDrawdown =
                drawdown;
        }
    }

    return maxDrawdown;
}

// =====================
// MONTE CARLO
// =====================

const trades =
    getJournal();

const simulations =
    1000;

let worstDrawdown =
    0;

let averageDrawdown =
    0;

for (
    let i = 0;
    i < simulations;
    i++
) {

    const shuffled =
        shuffle(
            trades
        );

    const dd =
        calculateDrawdown(
            shuffled
        );

    averageDrawdown +=
        dd;

    if (
        dd >
        worstDrawdown
    ) {

        worstDrawdown =
            dd;
    }
}

averageDrawdown =
    (
        averageDrawdown /
        simulations
    ).toFixed(2);

console.log("");

console.log(
"===================================="
);

console.log(
"MONTE CARLO SIMULATION"
);

console.log(
"===================================="
);

console.log("");

console.log({

    simulations,

    trades:
        trades.length,

    averageDrawdown,

    worstDrawdown
});

console.log("");