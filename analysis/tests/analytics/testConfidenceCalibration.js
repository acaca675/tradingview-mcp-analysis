import {
    calibrateConfidence
}
from "./confidenceCalibration.js";

console.log(

    calibrateConfidence({

        rawConfidence: 92,

        historicalWinRate: 63,

        profitFactor: 1.85
    })
);