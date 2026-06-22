import {
    buildMarketReport
}
from "./marketReportEngine.js";

const report =
buildMarketReport({

    symbol:
        "BTCUSD",

    price:
        61810,

    structure: {

        trend:
            "BULLISH",

        structure:
            "HH_HL",

        score:
            90
    },

    volume: {

        state:
            "HIGH",

        score:
            80
    },

    confidence:
        84,

    trade: {

        entry:
            61810,

        stopLoss:
            61180,

        takeProfit:
            63070,

        atr:
            420,

        rr:
            2
    },

    signal: {

        decision:
            "BUY",

        reason:
            "VALID_SETUP"
    }
});

console.log("");

console.log(
"===================================="
);

console.log(
"MARKET REPORT"
);

console.log(
"===================================="
);

console.table([
    report
]);

console.log("");