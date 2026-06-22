import fs from "fs";

import { analyzeMarketStructure } from "../engines/marketStructure.js";
import { analyzeMomentum } from "../engines/momentumEngine.js";
import { analyzeVolume } from "../engines/volumeEngine.js";
import { calculateConfidence } from "../engines/confidenceEngine.js";

const FILES = [
    "BTCUSD",
    "ETHUSD",
    "ADAUSD"
];

function loadBars(symbol) {

    const raw =
        JSON.parse(
            fs.readFileSync(
                `./data/${symbol}.json`,
                "utf8"
            )
        );

    return raw.bars ?? [];
}

function buildConfidence(
    structure,
    momentum,
    volume
) {

    return calculateConfidence({

        trendStrength:
            structure.score ?? 50,

        compressionScore:
            10,

        volumeScore:
            volume.score ?? 50,

        context:

            structure.trend === "BULLISH"
                ? "BULLISH_AT_SUPPORT"
                : structure.trend === "BEARISH"
                ? "BEARISH_AT_RESISTANCE"
                : "NEUTRAL"
    });
}

function buildDecision(
    structure,
    confidence
) {

    if (
        structure.trend === "BULLISH"
        &&
        confidence.confidence >= 70
    ) {

        return "BUY";
    }

    if (
        structure.trend === "BEARISH"
        &&
        confidence.confidence >= 70
    ) {

        return "SELL";
    }

    return "WAIT";
}

function analyzeSymbol(
    symbol
) {

    const bars =
        loadBars(symbol);

    const structure =
        analyzeMarketStructure(
            bars
        );

    const momentum =
        analyzeMomentum(
            bars
        );

    const volume =
        analyzeVolume(
            bars
        );

    const confidence =
        buildConfidence(
            structure,
            momentum,
            volume
        );

    const decision =
        buildDecision(
            structure,
            confidence
        );

    const price =
        bars[
            bars.length - 1
        ]?.close ?? 0;

    return {

        symbol,

        price,

        trend:
            structure.trend,

        momentum:
            momentum.state,

        volume:
            volume.state,

        confidence:
            confidence.confidence,

        grade:
            confidence.grade,

        decision
    };
}

export function runV22() {

    console.log("");
    console.log(
        "===================================="
    );
    console.log(
        "MASTER TRADING SYSTEM V22"
    );
    console.log(
        "===================================="
    );
    console.log("");

    const results =
        FILES.map(
            analyzeSymbol
        );

    console.table(
        results
    );

    return results;
}

if (
    import.meta.url ===
    `file://${process.argv[1]}`
) {

    runV22();
}
