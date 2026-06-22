import {
    portfolioRiskManager
}
from "./portfolioRiskManager.js";

console.log(

    portfolioRiskManager({

        heat:6,

        drawdown:3,

        activePositions:4
    })
);