import {
    backtestTrade
}
from "./backtestEngine.js";

const result =
    backtestTrade({

        direction: "SELL",

        entry: 100,

        stopLoss: 110,

        takeProfit: 80,

        futureBars: [

            {
                high: 111,
                low: 95
            }
        ]
    });

console.log(result);