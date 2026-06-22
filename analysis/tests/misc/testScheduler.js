import {
    shouldRebalance
}
from "./portfolioRebalanceScheduler.js";

console.log(

    shouldRebalance({

        lastRebalanceDays:
            10,

        threshold:
            7
    })
);