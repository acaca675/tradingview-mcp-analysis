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
    allocatePortfolioV3
}
from "./portfolioAllocatorV3.js";

const symbols = [

    "BTCUSD",

    "ETHUSD",

    "ADAUSD"
];

const candidates = [];

function loadBars(
    symbol
) {

    const raw =
        fs.readFileSync(
            `./${symbol}.json`,
            "utf8"
        );

    const data =
        JSON.parse(raw);

    return data.bars;
}

for (
    const symbol
    of symbols
) {

    const bars =
        loadBars(
            symbol
        );

    const closes =
        bars.map(
            bar =>
                bar.close
        );

    const regime =
        detectRegime(
            closes
        );

    const score =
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

        score:
            score.score,

        regime:
            regime.regime,

        closes
    });
}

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
        ] = corr;
    }
}

const filtered =
    correlationFilter(

        candidates,

        correlations,

        0.85
    );

const equityCurve = [

    10000,
    10200,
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

const riskState =
    riskControl({

        drawdown:
            drawdown
                .maxDrawdown,

        losingStreak:
            1
    });

const portfolio =
    allocatePortfolioV3({

        capital:
            10000,

        riskPercent:
            riskState
                .riskPercent,

        assets:
            filtered
    });

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V5"
);

console.log(
"===================================="
);

console.log("");

console.log(
"MARKET REGIMES"
);

console.table(

    candidates.map(
        c => ({

            symbol:
                c.symbol,

            regime:
                c.regime,

            score:
                c.score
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
"FILTERED PORTFOLIO"
);

console.table(
    portfolio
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