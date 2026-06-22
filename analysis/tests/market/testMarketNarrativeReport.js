import {
    buildMarketReport
}
from "./marketNarrativeReport.js";

const report =
buildMarketReport({

    symbol:
        "BTCUSD",

    currentPrice:
        61810.83,

    trend:
        "BULLISH",

    structure:
        "HH_HL",

    volume:
        "ABOVE_AVERAGE",

    context:
        "BULLISH_AT_SUPPORT",

    support:
        59100,

    resistance:
        71606.55,

    confidence:
        84,

    grade:
        "A"
});

console.log("");

console.log(
"===================================="
);

console.log(
"MARKET NARRATIVE REPORT"
);

console.log(
"===================================="
);

console.log("");

console.dir(
    report,
    {
        depth: null
    }
);

console.log("");