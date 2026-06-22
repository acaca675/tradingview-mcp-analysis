import {
    analyzePortfolio
}
from "./portfolioIntelligence.js";

console.log(

    analyzePortfolio([

        {

            symbol:
                "BTCUSD",

            allocation:
                45
        },

        {

            symbol:
                "ETHUSD",

            allocation:
                30
        },

        {

            symbol:
                "ADAUSD",

            allocation:
                15
        }
    ])
);