import {
    createExecution
}
from "./executionEngine.js";

const trade =
createExecution({

    symbol:
        "ADAUSD",

    allocation:
        5000,

    riskCapital:
        50,

    currentPrice:
        0.25,

    stopLossPrice:
        0.23
});

console.log(
    trade
);