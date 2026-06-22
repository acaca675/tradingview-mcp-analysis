import fs from "fs";

import { analyzeMarketStructure } from "../engines/marketStructure.js";
import { analyzeMomentum } from "../engines/momentumEngine.js";
import { analyzeVolume } from "../engines/volumeEngine.js";
import { analyzeVolatility } from "../engines/volatilityEngine.js";
import { detectRegime } from "../engines/regimeEngine.js";
import { calculateConfidence } from "../engines/confidenceEngine.js";

const symbols = [
    "BTCUSD",
    "ETHUSD",
    "ADAUSD"
];

function loadData(symbol) {

    const data = JSON.parse(
        fs.readFileSync(
            `./data/${symbol}.json`,
            "utf8"
        )
    );

    return data.bars || [];
}

function analyze(symbol) {

    const bars = loadData(symbol);

    const structure =
        analyzeMarketStructure(
            bars
        );

    const momentum =
        analyzeMomentum(
            bars.map(
                x => x.close
            )
        );

    const volume =
        analyzeVolume(
            bars
        );

    const volatility =
        analyzeVolatility(
            bars
        );

    const trendStrength =
        structure.score || 50;

    const compressionScore =
        volatility.state === "LOW"
            ? 15
            : 5;

    const volumeScore =
        volume.score || 10;

    const context =
        structure.trend === "BULLISH"
            ? "BULLISH_AT_SUPPORT"
            : structure.trend === "BEARISH"
            ? "BEARISH_AT_RESISTANCE"
            : "NEUTRAL";

    const confidence =
        calculateConfidence({
            trendStrength,
            compressionScore,
            volumeScore,
            context
        });

    const regime =
        detectRegime({

            structure,

            trendStrength: {
                strength:
                    trendStrength
            },

            momentum,

            volatility
        });

    const last =
        bars[
            bars.length - 1
        ];

    return {

        symbol,

        price:
            last.close,

        trend:
            structure.trend,

        regime:
            regime.regime,

        confidence:
            confidence.confidence,

        grade:
            confidence.grade
    };
}

console.log("");
console.log("====================================");
console.log("MARKET ANALYSIS REPORT");
console.log("====================================");
console.log("");

const report =
    symbols.map(
        analyze
    );

console.table(
    report
);