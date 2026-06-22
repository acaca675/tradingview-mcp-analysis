import fs from "fs";

import {
    detectRegime
}
from "./regimeEngine.js";

import {
    correlation
}
from "./correlationEngine.js";

import {
    correlationFilter
}
from "./correlationFilter.js";

import {
    calculateTradeScore
}
from "./tradeScoreEngine.js";

import {
    allocatePortfolioV3
}
from "./portfolioAllocatorV3.js";

import {
    createExecution
}
from "./executionEngine.js";

import {
    buildEquityCurve
}
from "./liveEquityCurve.js";

import {
    calculateDrawdown
}
from "./drawdownEngine.js";

import {
    analyzeEquity
}
from "./equityAnalyzer.js";

import {
    riskControl
}
from "./riskControlEngine.js";

import {
    calculateHeat
}
from "./portfolioHeat.js";

import {
    monitorPortfolio
}
from "./portfolioMonitor.js";

const CAPITAL = 10000;

const symbols = [

    "BTCUSD",

    "ETHUSD",

    "ADAUSD",

    "SOLUSD"
];

/*
====================================
LOAD MARKET DATA
====================================
*/

function loadBars(
    symbol
) {

    const file =
        `./${symbol}.json`;

    if (
        !fs.existsSync(
            file
        )
    ) {

        return null;
    }

    const raw =
        fs.readFileSync(
            file,
            "utf8"
        );

    const data =
        JSON.parse(
            raw
        );

    return data.bars;
}

/*
====================================
SCAN MARKETS
====================================
*/

const candidates = [];

for (
    const symbol
    of symbols
) {

    const bars =
        loadBars(
            symbol
        );

    if (!bars) {

        continue;
    }

    const closes =
        bars.map(
            b => b.close
        );

    const currentPrice =
        closes[
            closes.length - 1
        ];

    const regime =
        detectRegime(
            closes
        );

    const tradeScore =
        calculateTradeScore({

            confidence:
                regime.confidence,

            rr: 2,

            trendStrength:
                "STRONG",

            aligned:
                true,

            regime:
                regime.regime
        });

    candidates.push({

        symbol,

        closes,

        currentPrice,

        score:
            tradeScore.score,

        grade:
            tradeScore.grade,

        regime:
            regime.regime,

        confidence:
            Number(
                regime.confidence
                    .toFixed(2)
            )
    });
}

/*
====================================
SORT BEST FIRST
====================================
*/

candidates.sort(

    (a, b) =>

        b.score -
        a.score
);

/*
====================================
CORRELATION MATRIX
====================================
*/

const correlations = {};

for (
    let i = 0;
    i < candidates.length;
    i++
) {

    for (
        let j = i + 1;
        j < candidates.length;
        j++
    ) {

        const a =
            candidates[i];

        const b =
            candidates[j];

        correlations[
            `${a.symbol}-${b.symbol}`
        ] =

            correlation(

                a.closes,

                b.closes
            );
    }
}

/*
====================================
FILTER CORRELATED ASSETS
====================================
*/

const filteredAssets =
    correlationFilter(

        candidates,

        correlations,

        0.95
    );

/*
====================================
LIVE EQUITY
====================================
*/

const equityCurve =
    buildEquityCurve();

const drawdown =
    calculateDrawdown(
        equityCurve
    );

const equity =
    analyzeEquity(
        equityCurve
    );

/*
====================================
RISK CONTROL
====================================
*/

const riskState =
    riskControl({

        drawdown:
            drawdown.maxDrawdown,

        losingStreak:
            1
    });

/*
====================================
PORTFOLIO ALLOCATION
====================================
*/

const portfolio =
    allocatePortfolioV3({

        capital:
            CAPITAL,

        riskPercent:
            riskState
                .riskPercent,

        assets:
            filteredAssets
    });

/*
====================================
PORTFOLIO HEAT
====================================
*/

const heat =
    calculateHeat(

        portfolio.map(
            () => ({

                riskPercent:
                    riskState
                        .riskPercent
            })
        )
    );

/*
====================================
EXECUTION PLAN
====================================
*/

const executions = [];

for (
    const asset
    of portfolio
) {

    const candidate =
        candidates.find(

            c =>

                c.symbol ===
                asset.symbol
        );

    const currentPrice =
        candidate.currentPrice;

    const stopLoss =
        currentPrice * 0.98;

    const execution =
        createExecution({

            symbol:
                asset.symbol,

            allocation:
                asset.allocation,

            riskCapital:
                asset.riskCapital,

            currentPrice,

            stopLossPrice:
                stopLoss
        });

    executions.push(
        execution
    );
}

/*
====================================
SIMULATED POSITIONS
====================================
*/

const positions =
    executions.map(
        execution => ({

            symbol:
                execution.symbol,

            pnlPercent:

                Number(

                    (
                        (
                            Math.random() * 10
                        ) - 5
                    ).toFixed(
                        2
                    )
                )
        })
    );

const monitor =
    monitorPortfolio(
        positions
    );

/*
====================================
OUTPUT
====================================
*/

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V7"
);

console.log(
"===================================="
);

console.log("");

console.log(
"MARKET ANALYSIS"
);

console.table(

    candidates.map(
        c => ({

            symbol:
                c.symbol,

            score:
                c.score,

            grade:
                c.grade,

            regime:
                c.regime
        })
    )
);

console.log("");

console.log(
"FILTERED PORTFOLIO"
);

console.table(
    portfolio
);

console.log("");

console.log(
"EXECUTION PLAN"
);

console.table(
    executions
);

console.log("");

console.log(
"PORTFOLIO MONITOR"
);

console.log(
    monitor
);

console.log("");

console.log(
"EQUITY"
);

console.log(
    equity
);

console.log("");

console.log(
"DRAWDOWN"
);

console.log(
    drawdown
);

console.log("");

console.log(
"PORTFOLIO HEAT"
);

console.log(
    heat
);

console.log("");

console.log(
"RISK CONTROL"
);

console.log(
    riskState
);

console.log("");