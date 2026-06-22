import {
    analyzeMarketStructure
}
from "./marketStructureV2.js";

import {
    analyzeVolume
}
from "./engines/volumeEngine.js";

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

import {
    calculateConfidenceV4
}
from "./engines/confidenceEngineV4.js";

import {
    buildATRTrade
}
from "./engines/atrRiskEngine.js";

import {
    validateSignalV2
}
from "./signalValidatorV2.js";

import {
    buildMarketReport
}
from "./marketReportV3.js";

export function analyzeMarket({

    symbol,

    bars
}) {

    const closes =
        bars.map(
            b => b.close
        );

    const structure =
        analyzeMarketStructure(
            bars
        );

    const volume =
        analyzeVolume(
            bars
        );

    const momentum =
        analyzeMomentum(
            closes
        );

    const volatility =
        analyzeVolatility(
            bars
        );

    const trend =
        trendStrength(
            closes
        );

    const confidence =
        calculateConfidenceV4({

            structure,

            volume,

            momentum,

            volatility,

            trend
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

    const signal =
        validateSignalV2({

            structure,

            momentum,

            confidence:
                confidence.confidence,

            volume,

            rr:
                trade.rr
        });

    return buildMarketReport({

        symbol,

        structure,

        volume,

        momentum,

        volatility,

        trend,

        confidence,

        trade,

        signal
    });
}