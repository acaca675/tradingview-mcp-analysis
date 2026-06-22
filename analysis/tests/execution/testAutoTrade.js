import {
    simulateTrade
}
from "./autoTradeSimulator.js";

const result =
    simulateTrade({

        symbol:
            "BTCUSD",

        direction:
            "BUY",

        entry:
            60000,

        stopLoss:
            59500,

        takeProfit:
            61000,

        size:
            0.1,

        simulatedExit:
            60600
    });

console.log(
    result
);