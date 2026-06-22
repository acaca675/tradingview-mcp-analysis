import fs from "fs";

import {
    analyzeMarketStructureV3
}
from "./marketStructureV3.js";

import {
    trendStrength
}
from "./trendStrengthV2.js";

import {
    analyzeMomentum
}
from "./engines/momentumEngine.js";

import {
    analyzeVolume
}
from "./engines/volumeEngine.js";

import {
    analyzeVolatility
}
from "./volatilityEngine.js";

import {
    detectRegimeV3
}
from "./regimeEngineV3.js";

import {
    calculateConfidenceV4
}
from "./engines/confidenceEngineV4.js";

import {
    buildATRTrade
}
from "./engines/atrRiskEngine.js";

const raw =
    JSON.parse(
        fs.readFileSync(
            "./BTCUSD.json",
            "utf8"
        )
    );

const bars =
    raw.bars;

const closes =
    bars.map(
        b => b.close
    );

const structure =
    analyzeMarketStructureV3(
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

const volume =
    analyzeVolume(
        bars
    );

const volatility =
    analyzeVolatility(
        bars
    );

const regime =
    detectRegimeV3({

        structure,

        trendStrength:
            trend.strength,

        momentum,

        volatility
    });

const confidence =
    calculateConfidenceV4({

        structure,

        trendStrength:
            trend.strength,

        momentum,

        volume,

        volatility,

        regime
    });

const tradePlan =
    buildATRTrade({

        bars,

        direction:
            "BUY"
    });

console.log({

    structure,

    trend,

    momentum,

    volume,

    volatility,

    regime,

    confidence,

    tradePlan
});