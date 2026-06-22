import {
    buildPortfolioReport
}
from "./marketReportPortfolio.js";

const reports = [

    {

        symbol:
            "BTCUSD",

        confidence:
            84,

        bias:
            "BUY"
    },

    {

        symbol:
            "ETHUSD",

        confidence:
            62,

        bias:
            "WAIT"
    },

    {

        symbol:
            "ADAUSD",

        confidence:
            78,

        bias:
            "BUY"
    }
];

const portfolio =

    buildPortfolioReport(
        reports
    );

console.log("");

console.log(
"===================================="
);

console.log(
"PORTFOLIO REPORT"
);

console.log(
"===================================="
);

console.log("");

console.table(
    portfolio.reports
);

console.log("");

console.log(
"BEST OPPORTUNITY"
);

console.log(
    portfolio.bestOpportunity
);

console.log("");