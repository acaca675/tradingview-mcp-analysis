import fs from "fs";

import {
    analyzeMarketStructureV4
}
from "./engines/marketStructureV4.js";

import {
    detectRegimeV4
}
from "./regimeEngineV4.js";

import {
    analyzeMomentum
}
from "./engines/momentumEngine.js";

import {
    analyzeVolatility
}
from "./volatilityEngine.js";

import {
    trendStrength
}
from "./trendStrengthV2.js";

const data =
    JSON.parse(
        fs.readFileSync(
            "./BTCUSD.json",
            "utf8"
        )
    );

const bars =
    data.bars;

const closes =
    bars.map(
        b => b.close
    );

const structure =
    analyzeMarketStructureV4(
        bars
    );

const trend =
    trendStrength(
        closes
    );

const momentum =
    analyzeMomentum(
        closes
    );

const volatility =
    analyzeVolatility(
        bars
    );

const regime =
    detectRegimeV4({

        structure,

        trendStrength: trend,

        momentum,

        volatility
    });

console.log("");

console.log(
"STRUCTURE"
);

console.log(
    structure
);

console.log("");

console.log(
"TREND"
);

console.log(
    trend
);

console.log("");

console.log(
"MOMENTUM"
);

console.log(
    momentum
);

console.log("");

console.log(
"VOLATILITY"
);

console.log(
    volatility
);

console.log("");

console.log(
"REGIME"
);

console.log(
    regime
);

console.log("");