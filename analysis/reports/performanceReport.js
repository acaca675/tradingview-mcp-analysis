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
    calculateMaxDrawdown
}
from "./maxDrawdownAnalyzer.js";

import {
    calculateRiskOfRuin
}
from "./riskOfRuinV2.js";

const raw =
    fs.readFileSync(

        "./trade_memory_v2.json",

        "utf8"
    );

const trades =
    JSON.parse(
        raw
    );

const metrics =
    calculateMetrics(
        trades
    );

/*
=====================
RETURNS
=====================
*/

const returns =
    trades.map(
        t => t.pnl
    );

/*
=====================
SHARPE
=====================
*/

const sharpe =
    calculateSharpeRatio(
        returns
    );

/*
=====================
EQUITY CURVE
=====================
*/

let equity =
    10000;

const equityCurve =
    [equity];

for (

    const trade
    of trades

) {

    equity *=

        (
            1 +
            trade.pnl /
            100
        );

    equityCurve.push(
        equity
    );
}

/*
=====================
DRAWDOWN
=====================
*/

const maxDrawdown =
    calculateMaxDrawdown(

        equityCurve
    );

/*
=====================
RISK OF RUIN
=====================
*/

const riskOfRuin =
    calculateRiskOfRuin({

        winRate:
            metrics.winRate,

        riskReward:

            metrics.avgLoss === 0

                ? 1

                :

                metrics.avgWin /
                metrics.avgLoss,

        capitalRiskPerTrade:
            1
    });

/*
=====================
GRADE
=====================
*/

let grade =
    "FAIL";

if (

    metrics.profitFactor > 2

    &&

    sharpe > 1.5

    &&

    maxDrawdown < 10

) {

    grade =
        "A";
}

else if (

    metrics.profitFactor > 1.5

    &&

    sharpe > 1

) {

    grade =
        "B";
}

else if (

    metrics.profitFactor > 1

) {

    grade =
        "C";
}

console.log("");

console.log(
"===================================="
);

console.log(
"PERFORMANCE REPORT V2"
);

console.log(
"===================================="
);

console.log("");

console.table([{

    trades:
        metrics.trades,

    winRate:
        metrics.winRate,

    profitFactor:
        metrics.profitFactor,

    expectancy:
        metrics.expectancy,

    sharpe,

    maxDrawdown,

    riskOfRuin,

    grade
}]);

console.log("");