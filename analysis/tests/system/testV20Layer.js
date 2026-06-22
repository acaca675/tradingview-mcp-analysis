import fs from "fs";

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

const rr =
    evaluateRiskReward(
        2.2
    );

const context =
    analyzeMarketContext({

        trend:
            "BULLISH",

        momentum:
            "BULLISH",

        volume:
            "HIGH",

        liquidity,

        rrState:
            rr
    });

const decision =
    makeDecision({

        confidence: 84,

        contextScore:
            context.contextScore,

        trend:
            "BULLISH",

        rr: 2.2
    });

console.log({
    sr,
    liquidity,
    rr,
    context,
    decision
});