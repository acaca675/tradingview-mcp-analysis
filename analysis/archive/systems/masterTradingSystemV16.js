import fs from "fs";

import {
    calculateMetrics
}
from "./performanceMetrics.js";

import {
    validateStrategy
}
from "./strategyValidator.js";

import {
    calculateRiskOfRuin
}
from "./riskOfRuinV2.js";

import {
    estimateSurvival
}
from "./capitalSurvivalEngine.js";

import {
    stressTestPortfolio
}
from "./portfolioStressTest.js";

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

const validation =
    validateStrategy(
        metrics
    );

const ruin =
    calculateRiskOfRuin({

        capital: 10000,

        riskPerTrade: 100,

        winRate:
            metrics.winRate,

        avgWin:
            metrics.avgWin,

        avgLoss:
            metrics.avgLoss
    });

const survival =
    estimateSurvival({

        capital: 10000,

        riskPercent: 1,

        maxLosingStreak: 20
    });

const portfolio = [

    {
        symbol:
            "BTCUSD",

        allocation:
            5000
    },

    {
        symbol:
            "ETHUSD",

        allocation:
            3000
    },

    {
        symbol:
            "ADAUSD",

        allocation:
            2000
    }
];

const stress =
    stressTestPortfolio(
        portfolio,
        30
    );

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V16"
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
"VALIDATION"
);

console.table([
    validation
]);

console.log("");

console.log(
"RISK OF RUIN"
);

console.table([
    ruin
]);

console.log("");

console.log(
"CAPITAL SURVIVAL"
);

console.table([
    survival
]);

console.log("");

console.log(
"PORTFOLIO STRESS TEST"
);

console.table(
    stress
);

console.log("");