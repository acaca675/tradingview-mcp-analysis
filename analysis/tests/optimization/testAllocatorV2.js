import {
    allocatePortfolio
}
from "./portfolioAllocatorV2.js";

const result =
    allocatePortfolio(

        10000,

        [

            {
                symbol:
                    "BTCUSD",

                score:
                    100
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
    );

console.table(
    result
);