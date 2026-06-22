import {
    saveTrade
}
from "./tradeDatabase.js";

import {
    analyzeTrades
}
from "./tradeAnalytics.js";

import {
    monitorEdge
}
from "./edgeMonitor.js";

import {
    reviewPerformance
}
from "./performanceReviewer.js";

saveTrade({

    symbol:
        "BTCUSD",

    pnl: 2.5,

    strategy:
        "EMA_TREND"
});

saveTrade({

    symbol:
        "ETHUSD",

    pnl: -1.2,

    strategy:
        "BREAKOUT"
});

console.log(
    "\nANALYTICS"
);

console.table([
    analyzeTrades()
]);

console.log(
    "\nEDGE"
);

console.table([
    monitorEdge()
]);

console.log(
    "\nPERFORMANCE"
);

console.table(
    reviewPerformance()
);