import fs from "fs";

import {
    compareStrategies
}
from "./strategyComparison.js";

import {
    walkForwardValidate
}
from "./walkForwardValidator.js";

import {
    monteCarloAnalyze
}
from "./monteCarloAnalyzer.js";

const trades =
JSON.parse(

    fs.readFileSync(

        "./trade_memory_v2.json",

        "utf8"
    )
);

const comparison =
    compareStrategies();

const walkForward =
    walkForwardValidate(
        trades
    );

const monteCarlo =
    monteCarloAnalyze(

        trades,

        1000
    );

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V13"
);

console.log(
"===================================="
);

console.log("");

console.log(
"STRATEGY COMPARISON"
);

console.table(
    comparison
);

console.log("");

console.log(
"WALK FORWARD VALIDATION"
);

console.table([
    walkForward
]);

console.log("");

console.log(
"MONTE CARLO ANALYSIS"
);

console.table([
    monteCarlo
]);

console.log("");

const bestStrategy =
    comparison[0];

console.log(
"BEST STRATEGY"
);

console.log(
    bestStrategy
);

console.log("");