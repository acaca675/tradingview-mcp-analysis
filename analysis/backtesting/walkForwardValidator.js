import fs from "fs";

import {
    calculateMetrics
}
from "./performanceMetrics.js";

const raw =
    fs.readFileSync(
        "./trade_memory_v2.json",
        "utf8"
    );

const trades =
    JSON.parse(raw);

const split =
    Math.floor(
        trades.length * 0.7
    );

const trainTrades =
    trades.slice(
        0,
        split
    );

const testTrades =
    trades.slice(
        split
    );

const trainMetrics =
    calculateMetrics(
        trainTrades
    );

const testMetrics =
    calculateMetrics(
        testTrades
    );

const pfDifference =

    Number(

        Math.abs(

            trainMetrics.profitFactor -

            testMetrics.profitFactor

        ).toFixed(2)
    );

const robust =

    pfDifference < 0.5;

console.log("");

console.log(
"===================================="
);

console.log(
"WALK FORWARD VALIDATOR V2"
);

console.log(
"===================================="
);

console.log("");

console.log(
"TRAIN DATA"
);

console.table([
    trainMetrics
]);

console.log("");

console.log(
"TEST DATA"
);

console.table([
    testMetrics
]);

console.log("");

console.log(
"ROBUSTNESS"
);

console.table([{

    trainPF:
        trainMetrics.profitFactor,

    testPF:
        testMetrics.profitFactor,

    difference:
        pfDifference,

    robust
}]);

console.log("");