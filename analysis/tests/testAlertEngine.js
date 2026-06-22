import {
    generateAlerts
}
from "./alertEngine.js";

console.log(

    generateAlerts({

        confidence: 90,

        drawdown: 6,

        regimeDrift: true,

        breakout: true
    })
);