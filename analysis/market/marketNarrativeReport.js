import {
    buildNarrative
}
from "./marketNarrativeEngine.js";

import {
    analyzeEntryTiming
}
from "./entryTimingEngine.js";

import {
    calculateInvalidation
}
from "./invalidationEngine.js";

export function buildMarketReport({

    symbol,

    currentPrice,

    trend,

    structure,

    volume,

    context,

    support,

    resistance,

    confidence,

    grade

}) {

    const narrative =
        buildNarrative({

            trend,

            structure,

            volume,

            context,

            support,

            resistance,

            currentPrice
        });

    const timing =
        analyzeEntryTiming({

            currentPrice,

            support,

            resistance
        });

    const invalidation =
        calculateInvalidation({

            trend,

            support,

            resistance
        });

    return {

        symbol,

        currentPrice,

        trend,

        structure,

        volume,

        context,

        support,

        resistance,

        confidence,

        grade,

        timing:
            timing.timing,

        idealEntry:
            timing.idealEntry,

        invalidation:
            invalidation.invalidationLevel,

        invalidationReason:
            invalidation.reason,

        narrative
    };
}