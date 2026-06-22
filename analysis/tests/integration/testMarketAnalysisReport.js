import {
    generateMarketReport
}
from "./marketAnalysisReport.js";

import {
    tradingDecision
}
from "./tradingDecisionEngine.js";

const report =
    generateMarketReport(
        "BTCUSD"
    );

const decision =
    tradingDecision(
        report
    );

console.log("");

console.log(
"===================================="
);

console.log(
"BTC MARKET REPORT"
);

console.log(
"===================================="
);

console.log("");

console.log(
    report
);

console.log("");

console.log(
    decision
);

console.log("");