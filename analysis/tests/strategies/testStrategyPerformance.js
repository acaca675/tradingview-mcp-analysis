import {
    trackStrategy
}
from "./strategyPerformanceTracker.js";

console.log(

    trackStrategy([

        { pnl:100 },

        { pnl:-50 },

        { pnl:200 },

        { pnl:-30 }
    ])
);