import fs from "fs";

import {
    getAvailableMarkets
}
from "./universeManagerV2.js";

import {
    detectRegime
}
from "./regimeEngine.js";

import {
    rotateStrategy
}
from "./strategyRotation.js";

import {
    runStrategy
}
from "./multiStrategyEngine.js";

const symbols =
    getAvailableMarkets();

const results = [];

for (
    const symbol
    of symbols
) {

    console.log(
    "Loading:",
    symbol
);
    const raw =
        fs.readFileSync(

            `./${symbol}.json`,

            "utf8"
        );

    let data;

try {

    data =
        JSON.parse(raw);

}
catch(error) {

    console.log(
        `INVALID JSON: ${symbol}`
    );

    continue;
}
if (
    !data.bars
) {

    console.log(
        `NO BARS: ${symbol}`
    );

    continue;
}

    const closes =
        data.bars.map(
            b => b.close
        );

    const regime =
        detectRegime(
            closes
        );

    const strategy =
        rotateStrategy(
            regime.regime
        );

    const signal =
        runStrategy({

            strategy,

            closes
        });

    results.push({

        symbol,

        regime:
            regime.regime,

        strategy,

        signal:
            signal.signal,

        confidence:
            signal.confidence
    });
}

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V9"
);

console.log(
"===================================="
);

console.log("");

console.table(
    results
);

console.log("");