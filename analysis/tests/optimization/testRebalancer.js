import {
    rebalancePortfolio
}
from "./portfolioRebalancer.js";

const portfolio = {

    BTCUSD: 50,

    ETHUSD: 30,

    SOLUSD: 20
};

const rankings = [

    {
        symbol:
            "BTCUSD",

        score:
            300
    },

    {
        symbol:
            "ETHUSD",

        score:
            200
    },

    {
        symbol:
            "SOLUSD",

        score:
            500
    }
];

console.log(

    rebalancePortfolio(

        portfolio,

        rankings
    )
);