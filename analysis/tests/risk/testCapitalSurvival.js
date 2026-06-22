import {
    estimateSurvival
}
from "./capitalSurvivalEngine.js";

console.log(

    estimateSurvival({

        capital: 10000,

        riskPercent: 1,

        maxLosingStreak: 20
    })
);