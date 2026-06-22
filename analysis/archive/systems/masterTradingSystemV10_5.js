import {

    rankStrategies

}
from "./strategyRankingEngine.js";

import {

    selectBestStrategy

}
from "./adaptiveStrategySelector.js";

import {

    analyzeRegimePerformance

}
from "./regimePerformanceDB.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V10.5"
);

console.log(
"===================================="
);

console.log("");

const ranking =
    rankStrategies();

console.log(
"STRATEGY RANKING"
);

console.table(
    ranking
);

console.log("");

const regimeStats =
    analyzeRegimePerformance();

console.log(
"REGIME PERFORMANCE"
);

console.log(
    regimeStats
);

console.log("");

const currentRegime =
    "TRENDING";

const strategy =
    selectBestStrategy(

        currentRegime
    );

console.log(
"CURRENT REGIME"
);

console.log(
    currentRegime
);

console.log("");

console.log(
"SELECTED STRATEGY"
);

console.log(
    strategy
);

console.log("");