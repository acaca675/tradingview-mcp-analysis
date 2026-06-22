import {
    reviewTrade
}
from "./tradeReviewEngine.js";

const review =
reviewTrade({

    symbol:
        "BTCUSD",

    pnl:
        -2.4,

    confidence:
        58,

    rr:
        1.4,

    trend:
        "BULLISH",

    context:
        "BEARISH_AT_RESISTANCE"
});

console.log("");

console.log(
"TRADE REVIEW"
);

console.log("");

console.dir(
    review,
    {
        depth:null
    }
);

console.log("");