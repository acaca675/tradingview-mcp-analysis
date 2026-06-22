import {
    calculateRiskReward
}
from "./riskRewardEngineV2.js";

console.log(

    calculateRiskReward({

        entry:
            61810,

        stopLoss:
            59100,

        takeProfit:
            71606
    })
);