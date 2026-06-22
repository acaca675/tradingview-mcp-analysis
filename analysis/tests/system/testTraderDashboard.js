import {

    createPosition,

    updatePosition

}
from "./positionManager.js";

import {

    monitorTrades

}
from "./activeTradeMonitor.js";

import {

    buildDashboard

}
from "./dailyTraderDashboard.js";

const trade =

    createPosition({

        symbol:
            "BTCUSD",

        direction:
            "BUY",

        entry:
            60000,

        stopLoss:
            59000,

        takeProfit:
            63000,

        size:
            1
    });

const updated =

    updatePosition({

        position:
            trade,

        currentPrice:
            61500
    });

const monitor =

    monitorTrades([
        updated
    ]);

const dashboard =

    buildDashboard({

        equity:
            10500,

        drawdown:
            3.5,

        portfolio: [
            updated
        ],

        activeTrades:
            monitor
    });

console.log("");

console.log(
"===================================="
);

console.log(
"DAILY TRADER DASHBOARD"
);

console.log(
"===================================="
);

console.log("");

console.table([
    dashboard
]);

console.log("");

console.table(
    monitor.trades
);

console.log("");