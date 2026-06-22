import {

    analyzeRegimeV2

}
from "./regimeWinRateDBV2.js";

import {

    analyzeStrategyV2

}
from "./strategyWinRateDBV2.js";

import {

    buildWeights

}
from "./adaptiveWeightEngineV2.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V12"
);

console.log(
"===================================="
);

console.log("");

const regimeStats =
    analyzeRegimeV2();

const strategyStats =
    analyzeStrategyV2();

const weights =
    buildWeights(

        strategyStats
    );

console.log(
"REGIME ANALYSIS"
);

console.table(
    regimeStats
);

console.log("");

console.log(
"STRATEGY ANALYSIS"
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

console.log(
"BEST STRATEGY"
);

console.log(
    weights[0]
);

console.log("");