import {
    buildConfidenceBreakdown
}
from "./confidenceBreakdown.js";

console.table(

    buildConfidenceBreakdown({

        trend: "BULLISH",

        structure: "HH_HL",

        volume: "ABOVE_AVERAGE",

        compression: "NORMAL",

        context: "BULLISH_AT_SUPPORT"
    })
);