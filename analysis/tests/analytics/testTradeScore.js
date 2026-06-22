import {
    calculateTradeScore
}
from "./tradeScoreEngine.js";

console.log(

    calculateTradeScore({

        confidence:
            90,

        rr:
            3,

        trendStrength:
            "STRONG",

        aligned:
            true,

        regime:
            "TRENDING"
    })
);