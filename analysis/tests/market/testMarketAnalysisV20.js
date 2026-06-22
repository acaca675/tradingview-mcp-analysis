import fs from "fs";

import {
    analyzeMarketStructure
}
from "./marketStructureV2.js";

import {
    analyzeVolume
}
from "./engines/volumeEngine.js";

import {
    analyzeTrendStrength
}
from "./trendStrengthV2.js";

import {
    analyzeMomentum
}
from "./engines/momentumEngine.js";

import {
    analyzeVolatility
}
from "./volatilityEngine.js";

import {
    calculateConfidence
}
from "./confidenceEngineV3.js";

import {
    buildATRTrade
}
from "./engines/atrRiskEngine.js";

import {
    analyzeSupportResistance
}
from "./supportResistanceEngine.js";

import {
    analyzeLiquidity
}
from "./liquidityEngine.js";

import {
    evaluateRiskReward
}
from "./riskRewardFilter.js";

import {
    analyzeMarketContext
}
from "./marketContextEngine.js";

import {
    makeDecision
}
from "./decisionEngineV2.js";

const symbols = [

    "BTCUSD.json",

    "ETHUSD.json",

    "ADAUSD.json"
];

const report = [];

for (
    const file
    of symbols
) {

    const raw =
        fs.readFileSync(
            file,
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

    const structure =
        analyzeMarketStructure(
            bars
        );

    const volume =
        analyzeVolume(
            bars
        );

    const trendStrength =
        analyzeTrendStrength(
            bars
        );

    const momentum =
        analyzeMomentum(
            bars
        );

    const volatility =
        analyzeVolatility(
            bars
        );

    const confidence =
        calculateConfidence({

            structure,

            volume,

            trendStrength:
                trendStrength.score,

            alignment:
                trendStrength.score >
                70
        });

    const trade =
        buildATRTrade({

            bars,

            direction:
                structure.trend ===
                "BEARISH"

                ? "SELL"

                : "BUY"
        });

    const sr =
        analyzeSupportResistance(
            bars
        );

    const liquidity =
        analyzeLiquidity({

            currentPrice,

            support:
                sr.support,

            resistance:
                sr.resistance
        });

    const rrState =
        evaluateRiskReward(
            trade.rr
        );

    const context =
        analyzeMarketContext({

            trend:
                structure.trend,

            momentum:
                momentum.state,

            volume:
                volume.state,

            liquidity,

            rrState
        });

    const decision =
        makeDecision({

            confidence,

            contextScore:
                context.contextScore,

            trend:
                structure.trend,

            rr:
                trade.rr
        });

    report.push({

        symbol:
            file.replace(
                ".json",
                ""
            ),

        trend:
            structure.trend,

        structure:
            structure.structure,

        momentum:
            momentum.state,

        volume:
            volume.state,

        volatility:
            volatility.state,

        confidence,

        support:
            Number(
                sr.support.toFixed(2)
            ),

        resistance:
            Number(
                sr.resistance.toFixed(2)
            ),

        liquidity:
            liquidity.state,

        entry:
            Number(
                trade.entry.toFixed(2)
            ),

        stopLoss:
            Number(
                trade.stopLoss.toFixed(2)
            ),

        takeProfit:
            Number(
                trade.takeProfit.toFixed(2)
            ),

        rr:
            trade.rr,

        decision:
            decision.decision,

        grade:
            decision.grade
    });
}

console.log("");
console.log(
"===================================="
);
console.log(
"ADVANCED MARKET REPORT"
);
console.log(
"===================================="
);
console.log("");

console.table(report);