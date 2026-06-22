import {
    calculateRiskOfRuin
}
from "./riskOfRuinV2.js";

console.log(

    calculateRiskOfRuin({

        capital: 10000,

        riskPerTrade: 100,

        winRate: 52.5,

        avgWin: 1.38,

        avgLoss: 1.25
    })
);