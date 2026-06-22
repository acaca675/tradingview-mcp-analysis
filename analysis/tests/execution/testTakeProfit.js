import {
    calculateTakeProfit
}
from "./takeProfitEngine.js";

console.log(

    calculateTakeProfit({

        entry:
            61810,

        stopLoss:
            59100,

        riskReward:
            3
    })
);