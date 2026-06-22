import {
    calculateExposure
}
from "./exposureEngine.js";

console.log(

    calculateExposure({

        capital:
            10000,

        positions: [

            {
                symbol:
                    "BTC",

                allocation:
                    5000
            },

            {
                symbol:
                    "ADA",

                allocation:
                    3000
            },

            {
                symbol:
                    "ETH",

                allocation:
                    2000
            }
        ]
    })
);