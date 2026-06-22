import fs from "fs";

import {
    calculateMetrics
}
from "./performanceMetrics.js";

import {
    validateStrategy
}
from "./strategyValidator.js";

const raw =
    fs.readFileSync(

        "./trade_memory_v2.json",

        "utf8"
    );

const trades =
    JSON.parse(raw);

const metrics =
    calculateMetrics(
        trades
    );

const validation =
    validateStrategy(
        metrics
    );

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V12.5"
);

console.log(
"===================================="
);

console.log("");

console.log(
"PERFORMANCE"
);

console.table([
    metrics
]);

console.log("");

console.log(
"VALIDATION"
);

console.table([
    validation
]);

console.log("");