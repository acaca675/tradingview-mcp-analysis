import {
    analyzeTrades
}
from "./tradeAnalytics.js";

import {
    setupPerformance
}
from "./setupPerformance.js";

import {
    confidenceAnalytics
}
from "./confidenceAnalytics.js";

console.log(
    "\nTRADE ANALYTICS"
);

console.table(
    [analyzeTrades()]
);

console.log(
    "\nSETUP PERFORMANCE"
);

console.table(
    setupPerformance()
);

console.log(
    "\nCONFIDENCE ANALYTICS"
);

console.table(
    confidenceAnalytics()
);