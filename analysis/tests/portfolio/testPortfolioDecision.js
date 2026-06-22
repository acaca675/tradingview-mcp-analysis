import {
    buildPortfolioDecision
}
from "./portfolioDecisionEngine.js";

const portfolio =

[
    {

        symbol:
            "BTCUSD",

        confidence:
            84,

        rr:
            3.6
    },

    {

        symbol:
            "ETHUSD",

        confidence:
            68,

        rr:
            1.2
    },

    {

        symbol:
            "ADAUSD",

        confidence:
            79,

        rr:
            2.1
    }
];

console.table(

    buildPortfolioDecision(
        portfolio
    )
);