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

const report =
    analyzeJournal(
        trades
    );

console.log("");

console.log(
"===================================="
);

console.log(
"PERFORMANCE DASHBOARD"
);

console.log(
"===================================="
);

console.log("");

for (
    const key
    in report
) {

    console.log(
        `${key} :`,
        report[key]
    );
}

console.log("");