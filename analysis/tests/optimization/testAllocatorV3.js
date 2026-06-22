import {
    allocatePortfolioV3
}
from "./portfolioAllocatorV3.js";

const result =
    allocatePortfolioV3({

        capital:
            10000,

        riskPercent:
            1,

        assets: [

            {
                symbol:
                    "BTCUSD",

                score:
                    95
            },

            {
                symbol:
                    "ETHUSD",

                score:
                    80
            },

            {
                symbol:
                    "ADAUSD",

                score:
                    60
            }
        ]
    });

console.table(
    result
);