import {
    allocateCapital
}
from "./allocationEngine.js";

const result =
    allocateCapital({

        capital:
            10000,

        setups: [

            {
                symbol:
                    "BTC",

                score:
                    200
            },

            {
                symbol:
                    "ETH",

                score:
                    150
            },

            {
                symbol:
                    "SOL",

                score:
                    100
            }
        ]
    });

console.log(
    result
);