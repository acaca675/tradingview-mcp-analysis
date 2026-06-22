import {

    riskOfRuin

}
from "./riskOfRuinAnalyzer.js";

import {

    strategyRobustness

}
from "./strategyRobustness.js";

import {

    optimizeRegime

}
from "./regimeOptimizer.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V14"
);

console.log(
"===================================="
);

console.log("");

const bestStrategy = {

    strategy:
        "BREAKOUT",

    winRate:
        52,

    profitFactor:
        1.95,

    expectancy:
        0.48
};

const walkForward = {

    stability:
        97.62
};

const regimeStats = [

    {

        regime:
            "TRENDING",

        totalPnL:
            208
    },

    {

        regime:
            "RANGING",

        totalPnL:
            -127
    },

    {

        regime:
            "VOLATILE",

        totalPnL:
            -498
    }
];

const ruin =
riskOfRuin({

    winRate:
        bestStrategy.winRate,

    riskReward:
        2,

    capitalRisk:
        50
});

const robustness =
strategyRobustness({

    profitFactor:
        bestStrategy.profitFactor,

    expectancy:
        bestStrategy.expectancy,

    stability:
        walkForward.stability
});

const regimes =
optimizeRegime(
    regimeStats
);

console.log(
"RISK OF RUIN"
);

console.table([
    ruin
]);

console.log("");

console.log(
"ROBUSTNESS"
);

console.table([
    robustness
]);

console.log("");

console.log(
"REGIME OPTIMIZER"
);

console.log(
    regimes
);

console.log("");