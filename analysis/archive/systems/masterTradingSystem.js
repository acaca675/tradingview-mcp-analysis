import {
    detectRegime
}
from "./regimeEngine.js";

import {
    selectStrategy
}
from "./strategySelector.js";

import {
    adaptiveSize
}
from "./adaptiveSizing.js";

import {
    riskControl
}
from "./riskControlEngine.js";

const closes = [

100,
101,
102,
103,
104,
105,
106,
107,
108,
109,
110,
111,
112,
113,
114,
115,
116,
117,
118,
120,
122,
124,
126,
128,
130

];

const regime =
    detectRegime(
        closes
    );

const strategy =
    selectStrategy(
        regime.regime
    );

const positionRisk =
    adaptiveSize({

        confidence: 92,

        rr: 3.5
    });

const riskState =
    riskControl({

        drawdown: 5,

        losingStreak: 1
    });

console.log("");

console.log(
"================================="
);

console.log(
"MASTER TRADING SYSTEM"
);

console.log(
"================================="
);

console.log({

    regime,

    strategy,

    positionRisk,

    riskState
});

console.log("");