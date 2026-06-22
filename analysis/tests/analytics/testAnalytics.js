import {
    getJournal
}
from "./tradeJournal.js";

import {
    analyzeJournal
}
from "./analyticsEngine.js";

const trades =
    getJournal();

console.log(
    analyzeJournal(
        trades
    )
);