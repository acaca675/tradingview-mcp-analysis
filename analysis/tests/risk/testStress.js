import {
    stressTestPortfolio
}
from "./portfolioStressTest.js";

console.table(

    stressTestPortfolio([

        {
            symbol:
                "BTCUSD",

            allocation:
                5000
        },

        {
            symbol:
                "ETHUSD",

            allocation:
                5000
        }

    ])
);