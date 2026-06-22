import { rankOpportunities }
from "./opportunityRankingEngine.js";

import { analyzePortfolio }
from "./portfolioIntelligence.js";

import { generateAlerts }
from "./alertEngine.js";

import { trackEdge }
from "./edgeTracker.js";

import { createDailyBriefing }
from "./dailyMarketBriefing.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V21"
);

console.log(
"===================================="
);

console.log("");

// =====================================
// MARKETS
// =====================================

const markets = [

    {
        symbol: "BTCUSD",
        trend: "BULLISH",
        context: "BULLISH_AT_SUPPORT",
        confidence: 84
    },

    {
        symbol: "ADAUSD",
        trend: "BULLISH",
        context: "BULLISH_AT_SUPPORT",
        confidence: 78
    },

    {
        symbol: "ETHUSD",
        trend: "BEARISH",
        context: "BEARISH_AT_RESISTANCE",
        confidence: 62
    }
];

// =====================================
// OPPORTUNITY RANKING
// =====================================

const ranked =
    rankOpportunities(
        markets
    );

console.log(
"TOP OPPORTUNITIES"
);

console.table(

    ranked.map(

        asset => ({

            symbol:
                asset.symbol,

            confidence:
                asset.confidence,

            score:
                asset.opportunityScore
        })
    )
);

// =====================================
// PORTFOLIO
// =====================================

const portfolio =
    analyzePortfolio([

        {
            symbol:
                "BTCUSD",

            allocation:
                45
        },

        {
            symbol:
                "ETHUSD",

            allocation:
                30
        },

        {
            symbol:
                "ADAUSD",

            allocation:
                15
        }
    ]);

console.log("");

console.log(
"PORTFOLIO INTELLIGENCE"
);

console.dir(
    portfolio,
    {
        depth:null
    }
);

// =====================================
// DAILY BRIEFING
// =====================================

const briefing =
    createDailyBriefing({

        health: {

            overall:
                "HEALTHY"
        },

        opportunities:
            ranked,

        portfolio
    });

console.log("");

console.log(
"DAILY BRIEFING"
);

console.dir(
    briefing,
    {
        depth:null
    }
);

// =====================================
// ALERTS
// =====================================

const alerts =
    generateAlerts({

        confidence:
            ranked[0]
            .confidence,

        drawdown:
            6,

        regimeDrift:
            true,

        breakout:
            true
    });

console.log("");

console.log(
"ACTIVE ALERTS"
);

console.table(
    alerts
);

// =====================================
// EDGE TRACKER
// =====================================

const edge =
    trackEdge({

        current: {

            winRate:
                61,

            profitFactor:
                1.8
        },

        previous: {

            winRate:
                54,

            profitFactor:
                1.2
        }
    });

console.log("");

console.log(
"EDGE TRACKER"
);

console.dir(
    edge,
    {
        depth:null
    }
);

// =====================================
// FINAL STATUS
// =====================================

console.log("");

console.log(
"===================================="
);

console.log(
"SYSTEM STATUS"
);

console.log(
"===================================="
);

console.log("");

console.log(
`BEST MARKET : ${ranked[0].symbol}`
);

console.log(
`TOP SCORE   : ${ranked[0].opportunityScore}`
);

console.log(
`EDGE STATUS : ${edge.status}`
);

console.log(
`ALERT COUNT : ${alerts.length}`
);

console.log(
`PORTFOLIO RISK : ${portfolio.concentrationRisk}`
);

console.log("");