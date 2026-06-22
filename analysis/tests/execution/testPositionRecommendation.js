import {
    recommendPosition
}
from "./positionRecommendationEngine.js";

console.log(

    recommendPosition({

        capital: 10000,

        riskPercent: 1,

        entry: 61810,

        stopLoss: 59100,

        confidence: 84
    })
);