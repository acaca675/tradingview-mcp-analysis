import fs from "fs";

import {
    detectSupportResistance
}
from "./supportResistanceEngine.js";

import {
    analyzeMarketContext
}
from "./marketContextEngine.js";

import {
    calculateConfidenceV4
}
from "./engines/confidenceEngineV4.js";

const raw =
    fs.readFileSync(
        "./BTCUSD.json",
        "utf8"
    );

const data =
    JSON.parse(raw);

const bars =
    data.bars;

const currentPrice =
    bars[
        bars.length - 1
    ].close;

/*
Trend
*/

const trend =

    currentPrice >

    bars[
        bars.length - 20
    ].close

        ?

        "BULLISH"

        :

        "BEARISH";

/*
Support Resistance
*/

const sr =
    detectSupportResistance(
        bars
    );

/*
Context
*/

const context =
    analyzeMarketContext({

        trend,

        sr
    });

/*
Confidence
*/

const confidence =
    calculateConfidenceV4({

        trendStrength:
            20,

        compressionScore:
            10,

        volumeScore:
            15,

        context:
            context.context
    });

console.log("");

console.log(
"===================================="
);

console.log(
"MARKET REPORT V3"
);

console.log(
"===================================="
);

console.log("");

console.log({

    symbol:
        "BTCUSD",

    currentPrice,

    trend,

    support:
        sr.support,

    resistance:
        sr.resistance,

    context:
        context.context,

    bias:
        context.bias,

    confidence:
        confidence.confidence,

    grade:
        confidence.grade
});

console.log("");