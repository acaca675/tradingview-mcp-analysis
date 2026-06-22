import {
    scanRegimes
}
from "./liveRegimeScanner.js";

import {
    scanCorrelations
}
from "./correlationScanner.js";

import {
    calculateTradeScore
}
from "./tradeScoreEngine.js";

import {
    autoPortfolioTrader
}
from "./autoPortfolioTraderReal.js";

const symbols = [

    "BTCUSD",

    "ETHUSD",

    "ADAUSD"
];

const regimes =
    scanRegimes(
        symbols
    );

const correlations =
    scanCorrelations(
        symbols
    );

const setups = [];

for (
    const market
    of regimes
) {

    const tradeScore =
        calculateTradeScore({

            confidence:
                market.confidence,

            rr:
                2,

            trendStrength:
                "STRONG",

            aligned:
                true,

            regime:
                market.regime
        });

    setups.push({

        symbol:
            market.symbol,

        score:
            tradeScore.score,

        grade:
            tradeScore.grade,

        regime:
            market.regime
    });
}

const allocations =
    autoPortfolioTrader(

        setups,

        10000
    );

console.log("");

console.log(
"================================="
);

console.log(
"MASTER TRADING SYSTEM V4"
);

console.log(
"================================="
);

console.log("");

console.log(
"REGIMES"
);

console.table(
    regimes
);

console.log("");

console.log(
"CORRELATIONS"
);

console.table(
    correlations
);

console.log("");

console.log(
"TRADE SCORES"
);

console.table(
    setups
);

console.log("");

console.log(
"PORTFOLIO"
);

console.table(
    allocations
);

console.log("");