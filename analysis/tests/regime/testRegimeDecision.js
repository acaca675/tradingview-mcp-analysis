import {
    regimeDecisionEngine
}
from "./regimeDecisionEngine.js";

const result =

    regimeDecisionEngine({

        regime:
            "TRENDING",

        signal:
            "BUY",

        confidence:
            82
    });

console.log("");

console.log(
"REGIME DECISION TEST"
);

console.log("");

console.table([
    result
]);

console.log("");