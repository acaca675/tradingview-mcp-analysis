import {
    PaperTrading
}
from "./paperTrading.js";

const portfolio =
    new PaperTrading(
        10000
    );

const trade =
    portfolio.openPosition({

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
            0.1
    });

console.log(
    "OPEN POSITION"
);

console.log(
    trade
);

portfolio.closePosition(
    trade.id,
    60500
);

console.log("");

console.log(
    "PORTFOLIO STATS"
);

console.log(
    portfolio.getStats()
);