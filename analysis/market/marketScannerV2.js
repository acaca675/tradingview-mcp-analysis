import {
    calculateRankingScore
}
from "./rankingEngine.js";

const markets = [

    {

        symbol:
            "BTCUSD",

        confidence:
            90,

        rr:
            3,

        trendStrength:
            "STRONG",

        aligned:
            true,

        decision:
            "BUY"
    },

    {

        symbol:
            "ETHUSD",

        confidence:
            75,

        rr:
            2,

        trendStrength:
            "MEDIUM",

        aligned:
            true,

        decision:
            "BUY"
    },

    {

        symbol:
            "SOLUSD",

        confidence:
            95,

        rr:
            4,

        trendStrength:
            "STRONG",

        aligned:
            true,

        decision:
            "SELL"
    }
];

const ranked =
    markets.map(
        market => ({

            ...market,

            score:
                calculateRankingScore(

                    market
                )
        })
    );

ranked.sort(

    (a, b) =>
        b.score - a.score
);

console.log("");
console.log(
"TOP SETUPS"
);
console.log("");

console.table(
    ranked
);