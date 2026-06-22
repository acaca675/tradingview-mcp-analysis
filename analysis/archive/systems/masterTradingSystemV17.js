import fs from "fs";

import {
    calculateMetrics
}
from "./performanceMetrics.js";

import {
    calculateSharpeRatio
}
from "./sharpeRatio.js";

import {
    calculateRecoveryFactor
}
from "./recoveryFactor.js";

import {

    calculateSystemScore,

    systemGrade

}
from "./systemScore.js";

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

const sharpe =
    calculateSharpeRatio(
        trades
    );

const totalProfit =

    trades.reduce(

        (sum,t) =>

            sum + t.pnl,

        0
    );

const maxDrawdown =
    12;

const recovery =
    calculateRecoveryFactor({

        totalProfit,

        maxDrawdown
    });

const score =
    calculateSystemScore({

        profitFactor:
            metrics.profitFactor,

        winRate:
            metrics.winRate,

        expectancy:
            metrics.expectancy,

        sharpeRatio:
            sharpe,

        recoveryFactor:
            recovery
    });

const grade =
    systemGrade(
        score
    );

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V17"
);

console.log(
"===================================="
);

console.log("");

console.table([

    {

        profitFactor:
            metrics.profitFactor,

        winRate:
            metrics.winRate,

        expectancy:
            metrics.expectancy,

        sharpeRatio:
            sharpe,

        recoveryFactor:
            recovery,

        score,

        grade
    }
]);

console.log("");