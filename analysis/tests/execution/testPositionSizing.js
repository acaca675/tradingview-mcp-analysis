import {
    calculatePositionSize
}
from "./positionSizing.js";

console.log(

    calculatePositionSize({

        capital:
            10000,

        riskPercent:
            1,

        entry:
            62000,

        stopLoss:
            61500
    })
);