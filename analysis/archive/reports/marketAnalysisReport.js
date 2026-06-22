import fs from "fs";

import { detectRegime }
from "./regimeEngineV4.js";

import { analyzeTrend }
from "./trendAnalyzer.js";

import { analyzeStructure }
from "./engines/marketStructureV4.js";

import { analyzeVolume }
from "./engines/volumeEngine.js";

import { analyzeMomentum }
from "./engines/momentumEngine.js";

import { calculateConfidenceV4 as calculateConfidence }
from "./engines/confidenceEngineV4.js";

export function generateMarketReport(
    symbol
) {

    const raw =
        fs.readFileSync(
            `./${symbol}.json`,
            "utf8"
        );

    const data =
        JSON.parse(raw);

    const bars =
        data.bars;

    const closes =
        bars.map(
            b => b.close
        );

    const volumes =
        bars.map(
            b => b.volume
        );

    const regime =
        detectRegime(
            closes
        );

    const trend =
        analyzeTrend(
            closes
        );

    const structure =
        analyzeStructure(
            bars
        );

    const volume =
        analyzeVolume(
            volumes
        );

    const momentum =
        analyzeMomentum(
            closes
        );

    const confidence =
        calculateConfidenceV4({

            regime,

            trend,

            structure,

            volume,

            momentum
        });

    return {

        symbol,

        price:
            closes[
                closes.length - 1
            ],

        regime,

        trend,

        structure,

        volume,

        momentum,

        confidence
    };
}