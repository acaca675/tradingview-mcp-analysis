import {
    analyzeRegimeWinRate
}
from "./regimeWinRateDB.js";

import {
    analyzeStrategyWinRate
}
from "./strategyWinRateDB.js";

import {
    calculateAdaptiveWeights
}
from "./adaptiveWeightEngine.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V11.5"
);

console.log(
"===================================="
);

console.log("");

const regimeStats =
    analyzeRegimeWinRate();

const strategyStats =
    analyzeStrategyWinRate();

const weights =
    calculateAdaptiveWeights();

console.log(
"REGIME PERFORMANCE"
);

console.table(
    regimeStats
);

console.log("");

console.log(
"STRATEGY PERFORMANCE"
);

console.table(
    strategyStats
);

console.log("");

console.log(
"ADAPTIVE WEIGHTS"
);

console.table(
    weights
);

console.log("");

const best =
    weights[0];

console.log(
"BEST STRATEGY"
);

console.log(
    best
);

console.log("");