import {
    monitorPortfolio
}
from "./portfolioMonitor.js";

const report =
monitorPortfolio([

    {

        symbol:
            "ADAUSD",

        pnlPercent:
            4.2
    },

    {

        symbol:
            "ETHUSD",

        pnlPercent:
            -1.1
    }
]);

console.log(
    report
);