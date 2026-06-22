import {
    calculateDrawdown
}
from "./drawdownEngine.js";

import {
    riskControl
}
from "./riskControlEngine.js";

import {
    analyzeEquity
}
from "./equityAnalyzer.js";

import {
    calculateTradeScore
}
from "./tradeScoreEngine.js";

const equityCurve = [

    10000,
    10300,
    9800,
    10500,
    11000,
    11800
];

const drawdown =
    calculateDrawdown(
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

const equity =
    analyzeEquity(
        equityCurve
    );

const tradeScore =
    calculateTradeScore({

        confidence:
            92,

        rr:
            3.5,

        trendStrength:
            "STRONG",

        aligned:
            true,

        regime:
            "TRENDING"
    });

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V3"
);

console.log(
"===================================="
);

console.log("");

console.log(
"EQUITY ANALYSIS"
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

console.log(
"TRADE SCORE"
);

console.log(
    tradeScore
);

console.log("");