import {
    simulateTrade
}
from "./autoTradeSimulator.js";

const setups = [

    {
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
            60700
    },

    {
        symbol:
            "SOLUSD",

        direction:
            "SELL",

        entry:
            150,

        stopLoss:
            155,

        takeProfit:
            140,

        size:
            1,

        simulatedExit:
            145
    }
];

for (
    const setup
    of setups
) {

    const result =
        simulateTrade(
            setup
        );

    console.log("");

    console.log(
        setup.symbol
    );

    console.log(
        result.trade
    );
}