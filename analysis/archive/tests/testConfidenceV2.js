import {
    calculateConfidenceV2
}
from "./confidenceEngineV2.js";

const result =
    calculateConfidenceV2({

        trend: "bearish",

        aligned: true,

        rr: 2,

        validTrade: true,

        trendStrength: "STRONG"
    });

console.log(result);