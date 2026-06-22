import fs from "fs";

import {
    calculateMetrics
}
from "./performanceMetrics.js";

import {
    monteCarloAnalyzer
}
from "./monteCarloAnalyzerV2.js";

import {
    portfolioStressTest
}
from "./portfolioStressTest.js";

import {
    robustnessScore
}
from "./robustnessEngineV2.js";

const trades =
JSON.parse(

    fs.readFileSync(

        "./trade_memory_v2.json",

        "utf8"
    )
);

const metrics =
calculateMetrics(
    trades
);

const monteCarlo =
monteCarloAnalyzer(
    trades
);

const stress20 =
portfolioStressTest(

    10000,

    20
);

const stress40 =
portfolioStressTest(

    10000,

    40
);

const robustness =
robustnessScore({

    profitFactor:
        metrics.profitFactor,

    winRate:
        metrics.winRate,

    expectancy:
        metrics.expectancy
});

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V15"
);

console.log(
"===================================="
);

console.log("");

console.log(
"PERFORMANCE"
);

console.table([
    metrics
]);

console.log("");

console.log(
"MONTE CARLO"
);

console.table([
    monteCarlo
]);

console.log("");

console.log(
"STRESS TEST"
);

console.table([

    stress20,

    stress40
]);

console.log("");

console.log(
"ROBUSTNESS"
);

console.table([
    robustness
]);

console.log("");