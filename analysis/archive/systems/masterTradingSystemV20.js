import {
    analyzeMarketHealth
}
from "./marketHealthEngine.js";

import {
    createDailyBriefing
}
from "./dailyMarketBriefing.js";

import {
    buildPortfolioPlan
}
from "./portfolioCommander.js";

import {
    buildExecutionPlan
}
from "./tradeExecutionPlan.js";

const decisions = [

    {
        symbol:
            "BTCUSD",

        confidence:
            84,

        rr:
            3.6,

        trend:
            "BULLISH",

        decision:
            "BUY"
    },

    {
        symbol:
            "ADAUSD",

        confidence:
            79,

        rr:
            2.1,

        trend:
            "BULLISH",

        decision:
            "WATCH"
    },

    {
        symbol:
            "ETHUSD",

        confidence:
            68,

        rr:
            1.2,

        trend:
            "BEARISH",

        decision:
            "WAIT"
    }
];

console.log("");
console.log(
"===================================="
);
console.log(
"MASTER TRADING SYSTEM V20"
);
console.log(
"===================================="
);
console.log("");

const health =
    analyzeMarketHealth(
        decisions
    );

console.log(
"MARKET HEALTH"
);

console.table([
    health
]);

const portfolio =
    buildPortfolioPlan({

        capital:
            10000,

        decisions
    });

console.log("");

console.log(
"PORTFOLIO PLAN"
);

console.table(
    portfolio
);

console.log("");

const execution =
    buildExecutionPlan({

        symbol:
            "BTCUSD",

        entry:
            59691,

        stopLoss:
            59100,

        takeProfit:
            71606,

        capital:
            10000,

        riskPercent:
            1
    });

console.log(
"EXECUTION PLAN"
);

console.table([
    execution
]);

console.log("");

const briefing =
    createDailyBriefing({

        health,

        opportunities:
            decisions,

        portfolio
    });

console.log(
"DAILY BRIEFING"
);

console.dir(
    briefing,
    {
        depth: null
    }
);

console.log("");