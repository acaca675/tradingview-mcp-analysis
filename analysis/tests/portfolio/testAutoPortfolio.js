import {
    buildPortfolio
}
from "./autoPortfolioManager.js";

const portfolio =
    buildPortfolio({

        capital:
            10000,

        riskPercent:
            1,

        setups: [

            {

                symbol:
                    "BTCUSD",

                trend:
                    "bearish",

                confidence:
                    90,

                rr:
                    2.5,

                rankingScore:
                    220,

                entry:
                    62000,

                stopLoss:
                    62500
            },

            {

                symbol:
                    "ETHUSD",

                trend:
                    "bullish",

                confidence:
                    85,

                rr:
                    2.2,

                rankingScore:
                    180,

                entry:
                    2500,

                stopLoss:
                    2450
            },

            {

                symbol:
                    "SOLUSD",

                trend:
                    "bullish",

                confidence:
                    80,

                rr:
                    2.0,

                rankingScore:
                    150,

                entry:
                    150,

                stopLoss:
                    145
            }
        ]
    });

console.log(
    portfolio
);