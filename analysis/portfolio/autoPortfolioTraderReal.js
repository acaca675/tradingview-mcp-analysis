import {
    allocatePortfolioV3
}
from "./portfolioAllocatorV3.js";

export function autoPortfolioTrader(

    setups,

    capital

) {

    return allocatePortfolioV3({

        capital,

        riskPercent: 1,

        assets: setups
    });
}