import {
    calculatePositionSize
}
from "./portfolioManager.js";

const result =
    calculatePositionSize({

        capital: 1000,

        riskPercent: 1,

        entry: 62838.76,

        stopLoss: 63152.27
    });

console.log(result);