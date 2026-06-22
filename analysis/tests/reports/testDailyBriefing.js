import {
    createDailyBriefing
}
from "./dailyMarketBriefing.js";

const briefing =
createDailyBriefing({

    health: {

        overall:
            "BULLISH"
    },

    opportunities: [

        {
            symbol:
                "BTCUSD",

            score:
                91
        },

        {
            symbol:
                "ADAUSD",

            score:
                84
        },

        {
            symbol:
                "ETHUSD",

            score:
                72
        }
    ],

    portfolio: {

        exposure:
            75,

        risk:
            "MEDIUM"
    }
});

console.dir(
    briefing,
    {
        depth:null
    }
);