import {
    rankStrategies
}
from "./strategyRankingEngine.js";

import {
    selectBestStrategy
}
from "./adaptiveStrategySelector.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V10"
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

const regime =
    "TRENDING";

const best =
    selectBestStrategy(
        regime
    );

console.log(
"CURRENT REGIME"
);

console.log(
    regime
);

console.log("");

console.log(
"SELECTED STRATEGY"
);

console.log(
    best
);

console.log("");