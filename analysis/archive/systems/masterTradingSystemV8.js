import {
    manageTrades
}
from "./liveTradeManager.js";

import {
    portfolioRiskManager
}
from "./portfolioRiskManager.js";

import {
    trackStrategy
}
from "./strategyPerformanceTracker.js";

import {
    buildEquityCurve
}
from "./liveEquityCurve.js";

import {
    calculateDrawdown
}
from "./drawdownEngine.js";

const activeTrades = [

    {

        symbol:
            "ADAUSD",

        pnlPercent:
            7.5
    },

    {

        symbol:
            "ETHUSD",

        pnlPercent:
            -3.1
    },

    {

        symbol:
            "BTCUSD",

        pnlPercent:
            1.2
    }
];

const tradeActions =

    manageTrades(
        activeTrades
    );

const equityCurve =

    buildEquityCurve();

const drawdown =

    calculateDrawdown(
        equityCurve
    );

const portfolioRisk =

    portfolioRiskManager({

        heat:3,

        drawdown:
            drawdown.maxDrawdown,

        activePositions:
            activeTrades.length
    });

const performance =

    trackStrategy([

        { pnl:120 },

        { pnl:-50 },

        { pnl:90 },

        { pnl:180 },

        { pnl:-30 }
    ]);

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V8"
);

console.log(
"===================================="
);

console.log("");

console.log(
"LIVE TRADE ACTIONS"
);

console.table(
    tradeActions
);

console.log("");

console.log(
"PORTFOLIO RISK"
);

console.log(
    portfolioRisk
);

console.log("");

console.log(
"STRATEGY PERFORMANCE"
);

console.log(
    performance
);

console.log("");

console.log(
"DRAWDOWN"
);

console.log(
    drawdown
);

console.log("");