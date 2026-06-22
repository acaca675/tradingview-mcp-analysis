import {
    riskControl
}
from "./riskControlEngine.js";

console.log(

    riskControl({

        drawdown: 12,

        losingStreak: 2
    })
);

console.log(

    riskControl({

        drawdown: 22,

        losingStreak: 6
    })
);