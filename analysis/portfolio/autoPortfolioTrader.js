import {
    simulateTrade
}
from "./autoTradeSimulator.js";

const signals = [

    {

        symbol:
            "BTCUSD",

        direction:
            "BUY",

        confidence:
            90,

        rr:
            3
    },

    {

        symbol:
            "ETHUSD",

        direction:
            "BUY",

        confidence:
            80,

        rr:
            2
    },

    {

        symbol:
            "SOLUSD",

        direction:
            "SELL",

        confidence:
            95,

        rr:
            4
    }
];

console.log("");

console.log(
"===================================="
);

console.log(
"AUTO PORTFOLIO TRADER"
);

console.log(
"===================================="
);

console.log("");

for (
    const signal
    of signals
) {

    const result =
        simulateTrade({

            symbol:
                signal.symbol,

            direction:
                signal.direction,

            entry:
                100,

            stopLoss:
                95,

            takeProfit:
                110,

            size:
                1,

            simulatedExit:

                Math.random() > 0.5

                    ? 110

                    : 95
        });

    console.log({

        symbol:
            signal.symbol,

        pnl:
            result.trade.pnl,

        balance:
            result.stats
                .currentBalance
    });
}