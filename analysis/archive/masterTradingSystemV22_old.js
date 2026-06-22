import fs from "fs";

import {
    processSignal
}
from "./paperTradingFramework.js";

import {
    trackPositions
}
from "./paperPositionTracker.js";

import {
    calculatePerformance
}
from "./paperPerformanceTracker.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V22"
);

console.log(
"===================================="
);

console.log("");

const signals = [

    {

        symbol:
            "BTCUSD",

        decision:
            "BUY",

        confidence:
            88,

        entry:
            61810,

        stopLoss:
            61150,

        takeProfit:
            63300
    },

    {

        symbol:
            "ETHUSD",

        decision:
            "WAIT",

        confidence:
            50
    }
];

for (
    const signal
    of signals
) {

    const result =
        processSignal(
            signal
        );

    console.log(
        result
    );
}

const prices = {

    BTCUSD: 62150,

    ETHUSD: 1640,

    ADAUSD: 0.17
};

const positions =
    trackPositions(
        prices
    );

console.log("");

console.log(
"POSITIONS"
);

console.table(
    positions
);

const performance =
    calculatePerformance(
        positions
    );

console.log("");

console.log(
"PERFORMANCE"
);

console.table([
    performance
]);

console.log("");