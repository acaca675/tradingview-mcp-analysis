import {
    validateCapital
}
from "./capitalValidator.js";

console.log(

    validateCapital({

        capital:
            10000,

        riskPercent:
            1,

        drawdown:
            8
    })
);