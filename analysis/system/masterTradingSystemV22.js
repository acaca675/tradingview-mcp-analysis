import fs from "fs";

import { analyzeMarketStructure } from "../engines/marketStructure.js";
import { analyzeMomentum } from "../engines/momentumEngine.js";
import { analyzeVolume } from "../engines/volumeEngine.js";
import { calculateConfidence } from "../engines/confidenceEngine.js";
import { calculateATRRisk } from "../engines/atrRiskEngine.js";

import { runPaperTradingFramework } from "../paper/paperTradingFramework.js";
import { updatePaperPositions } from "../paper/paperPositionTracker.js";
import { calculatePaperPerformance } from "../paper/paperPerformanceTracker.js";

import { checkExit }
from "../execution/exitEngine.js";

import { closeTrade }
from "../execution/closeTradeEngine.js";

const SYMBOLS = [
    "BTCUSD",
    "ETHUSD",
    "ADAUSD"
];

function loadBars(symbol) {

    const raw = JSON.parse(
        fs.readFileSync(
            `./data/${symbol}.json`,
            "utf8"
        )
    );

    return raw.bars ?? [];
}

function buildConfidence(
    structure,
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
    trend,
    confidence
) {

    if (
        trend === "BULLISH"
        &&
        confidence >= 70
    ) {

        return "BUY";
    }

    if (
        trend === "BEARISH"
        &&
        confidence >= 70
    ) {

        return "SELL";
    }

    return "WAIT";
}

function buildTradeLevels(
    price,
    atr,
    decision
) {

    if (
        decision === "WAIT"
    ) {

        return {

            stopLoss: 0,
            takeProfit: 0
        };
    }

    if (
        decision === "BUY"
    ) {

        return {

            stopLoss:
                Number(
                    (
                        price -
                        atr * 1.5
                    ).toFixed(2)
                ),

            takeProfit:
                Number(
                    (
                        price +
                        atr * 3
                    ).toFixed(2)
                )
        };
    }

    return {

        stopLoss:
            Number(
                (
                    price +
                    atr * 1.5
                ).toFixed(2)
            ),

        takeProfit:
            Number(
                (
                    price -
                    atr * 3
                ).toFixed(2)
            )
    };
}

function analyzeSymbol(
    symbol
) {

    const bars =
        loadBars(symbol);

    if (
        bars.length === 0
    ) {

        return {

            symbol,

            error:
                "NO_DATA"
        };
    }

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

    const confidenceResult =
        buildConfidence(
            structure,
            volume
        );

    const confidence =
        confidenceResult.confidence;

    const decision =
        buildDecision(
            structure.trend,
            confidence
        );

    const atrRisk =
        calculateATRRisk(
            bars
        );

    const atr =
        Number(
            (
                atrRisk.atr ?? 0
            ).toFixed(2)
        );

    const price =
        Number(
            bars[
                bars.length - 1
            ].close
        );

    const levels =
        buildTradeLevels(
            price,
            atr,
            decision
        );

    return {

        symbol,

        price,

        trend:
            structure.trend,

        structure:
            structure.structure,

        momentum:
            momentum.state,

        volume:
            volume.state,

        confidence,

        grade:
            confidenceResult.grade,

        atr,

        stopLoss:
            levels.stopLoss,

        takeProfit:
            levels.takeProfit,

        decision
    };
}

export function runV22() {

    console.log("");
    console.log(
        "===================================="
    );

    console.log(
        "MASTER TRADING SYSTEM V22 + ATR"
    );

    console.log(
        "===================================="
    );

    console.log("");

    const results =
        SYMBOLS.map(
            analyzeSymbol
        );
const trades = results
    .filter(
        x => x.decision === "BUY"
    )
    .map(
        x => ({
            symbol: x.symbol,
            direction: x.decision,
            confidence: x.confidence,
            entry: x.price,
            stopLoss: x.stopLoss,
            takeProfit: x.takeProfit
        })
    );

const paperResult =
    runPaperTradingFramework({
        trades
    });

const latestPrices =
    Object.fromEntries(
        results.map(
            x => [
                x.symbol,
                x.price
            ]
        )
    );

const positions =
    updatePaperPositions({
        latestPrices
    });
    for (
    const position
    of positions
) {

    const exitSignal =
        checkExit(

            position,

            latestPrices[
                position.symbol
            ]
        );

    if (
        exitSignal
    ) {

        closeTrade({

            tradeId:
                position.id,

            exitPrice:
                exitSignal.exitPrice,

            reason:
                exitSignal.reason
        });

        console.log(

            "\nTRADE CLOSED",

            position.symbol,

            exitSignal.reason
        );
    }
}

const performance =
    calculatePaperPerformance(
        positions
    );

    console.table(
        results
    );
    console.log("");
console.log(
    "PAPER TRADES"
);

console.table(
    paperResult
);

console.log("");
console.log(
    "POSITIONS"
);

console.table(
    positions
);

console.log("");
console.log(
    "PERFORMANCE"
);

console.table([
    performance
]);

    return results;
}

if (
    import.meta.url ===
    `file://${process.argv[1]}`
) {

    runV22();
}