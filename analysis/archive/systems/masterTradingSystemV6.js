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

const CAPITAL = 10000;

const symbols = [

    "BTCUSD",

    "ETHUSD",

    "ADAUSD",

    "SOLUSD"
];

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

const candidates = [];

/*
=================================
MARKET ANALYSIS
=================================
*/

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

    const regime =
        detectRegime(
            closes
        );

    const scoreResult =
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

        regime:
            regime.regime,

        confidence:
            Number(
                regime.confidence
                    .toFixed(2)
            ),

        score:
            scoreResult.score,

        grade:
            scoreResult.grade
    });
}

/*
=================================
SORT HIGHEST SCORE FIRST
=================================
*/

candidates.sort(

    (a, b) =>

        b.score -
        a.score
);

/*
=================================
CORRELATION MATRIX
=================================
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

        const corr =
            correlation(

                a.closes,

                b.closes
            );

        correlations[
            `${a.symbol}-${b.symbol}`
        ] =
            Number(
                corr.toFixed(
                    4
                )
            );
    }
}

/*
=================================
CORRELATION FILTER V2
0.95 lebih realistis
=================================
*/

const filteredAssets =
    correlationFilter(

        candidates,

        correlations,

        0.95
    );

/*
=================================
EQUITY
=================================
*/

const equityCurve = [

    10000,
    10300,
    10100,
    10700,
    11200,
    11800
];

const drawdown =
    calculateDrawdown(
        equityCurve
    );

const equity =
    analyzeEquity(
        equityCurve
    );

/*
=================================
RISK CONTROL
=================================
*/

const riskState =
    riskControl({

        drawdown:
            drawdown.maxDrawdown,

        losingStreak:
            1
    });

/*
=================================
PORTFOLIO ALLOCATION
=================================
*/

const portfolio =
    allocatePortfolioV3({

        capital:
            CAPITAL,

        riskPercent:
            riskState.riskPercent,

        assets:
            filteredAssets
    });

/*
=================================
PORTFOLIO HEAT
=================================
*/

const heat =
    calculateHeat(

        portfolio.map(
            p => ({

                riskPercent:
                    riskState
                        .riskPercent
            })
        )
    );

/*
=================================
OUTPUT
=================================
*/

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V6.1"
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

            regime:
                c.regime,

            confidence:
                c.confidence,

            score:
                c.score,

            grade:
                c.grade
        })
    )
);

console.log("");

console.log(
"CORRELATION MATRIX"
);

console.table(
    correlations
);

console.log("");

console.log(
"FILTERED ASSETS"
);

console.table(

    filteredAssets.map(
        asset => ({

            symbol:
                asset.symbol,

            score:
                asset.score,

            grade:
                asset.grade
        })
    )
);

console.log("");

console.log(
"PORTFOLIO"
);

console.table(
    portfolio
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
"RISK CONTROL"
);

console.log(
    riskState
);

console.log("");