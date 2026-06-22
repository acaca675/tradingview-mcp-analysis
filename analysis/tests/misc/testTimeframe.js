import {
    analyzeTimeframes
}
from "./timeframeAnalyzer.js";

const result =
    analyzeTimeframes({

        M15: "bullish",

        H1: "bearish",

        H4: "bearish"
    });
console.log(result);