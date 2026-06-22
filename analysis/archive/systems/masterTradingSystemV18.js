import fs from "fs";

import {
    compareStrategies
}
from "./strategyComparison.js";

import {
    optimizeStrategy
}
from "./strategyOptimizer.js";

import {
    walkForwardValidate
}
from "./walkForwardValidator.js";

import {
    monteCarloV2
}
from "./monteCarloV2.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V18"
);

console.log(
"===================================="
);

console.log("");

const comparison =
    compareStrategies();

console.log(
"STRATEGY COMPARISON"
);

console.table(
    comparison
);

console.log("");

const optimizer =
    optimizeStrategy(
        comparison
    );

console.log(
"BEST STRATEGY"
);

console.log(
    optimizer
);

console.log("");

const trades =
    JSON.parse(

        fs.readFileSync(
            "./trade_memory_v2.json",
            "utf8"
        )
    );

const walkForward =
    walkForwardValidate(
        trades
    );

console.log(
"WALK FORWARD"
);

console.log(
    walkForward
);

console.log("");

const monteCarlo =
    monteCarloV2(
        trades,
        1000
    );

console.log(
"MONTE CARLO"
);

console.log(
    monteCarlo
);

console.log("");