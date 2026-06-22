import {

    adaptiveAllocate

}
from "./adaptivePortfolioAllocator.js";

console.table(

    adaptiveAllocate({

        capital:
            10000,

        assets: [

            {
                symbol:
                    "BTCUSD",

                score:
                    120
            },

            {
                symbol:
                    "ETHUSD",

                score:
                    90
            },

            {
                symbol:
                    "ADAUSD",

                score:
                    60
            }
        ]
    })
);