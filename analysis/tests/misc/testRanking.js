import {
    calculateRankingScore
}
from "./rankingEngine.js";

const result =
    calculateRankingScore({

        confidence: 90,

        rr: 2.5,

        trendStrength:
            "STRONG",

        aligned: true,

        decision:
            "SELL"
    });

console.log(result);