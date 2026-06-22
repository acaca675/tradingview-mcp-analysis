import {

    compareStrategies

}
from "./strategyComparisonV2.js";

console.log("");

console.log(
"===================================="
);

console.log(
"STRATEGY COMPARISON V2"
);

console.log(
"===================================="
);

console.log("");

const results =
    compareStrategies();

console.table(
    results
);

console.log("");

console.log(
"BEST STRATEGY"
);

console.log(
    results[0]
);

console.log("");