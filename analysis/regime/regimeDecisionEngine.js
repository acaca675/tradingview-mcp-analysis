import {
    strategyRegimeMap
}
from "./strategyRegimeMap.js";

import {
    regimeTradeFilter
}
from "./regimeTradeFilter.js";

export function regimeDecisionEngine({

    regime,

    signal,

    confidence

}) {

    const strategy =

        strategyRegimeMap[
            regime
        ];

    const filter =

        regimeTradeFilter({

            regime,

            signal
        });

    if (
        !filter.allowed
    ) {

        return {

            decision:
                "NO_TRADE",

            confidence,

            regime,

            reason:
                filter.reason
        };
    }

    if (
        confidence < 60
    ) {

        return {

            decision:
                "WAIT",

            confidence,

            regime,

            reason:
                "Low Confidence"
        };
    }

    return {

        decision:
            signal,

        confidence,

        regime,

        strategy:
            strategy.strategy,

        risk:
            strategy.risk,

        reason:
            filter.reason
    };
}