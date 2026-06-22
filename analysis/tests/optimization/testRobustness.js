import {
    robustnessValidator
}
from "./robustnessValidator.js";

console.log(

    robustnessValidator({

        profitFactor:
            1.22,

        winRate:
            52.5,

        expectancy:
            0.13,

        maxDrawdown:
            8
    })
);