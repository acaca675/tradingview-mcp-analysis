import {
    correlationFilter
}
from "./correlationFilter.js";

const assets = [

    {
        symbol:
            "BTC"
    },

    {
        symbol:
            "ETH"
    },

    {
        symbol:
            "SOL"
    }
];

const correlations = {

    "BTC-ETH":
        0.92,

    "BTC-SOL":
        0.55,

    "ETH-SOL":
        0.88
};

console.log(

    correlationFilter(

        assets,

        correlations
    )
);