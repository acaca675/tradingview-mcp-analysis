import {
    getQuote,
    getValues,
    getLabels
}
from "./liveDataReader.js";

import {
    parseLabels
}
from "./labelParser.js";

import {
    calculateRiskReward
}
from "./riskManager.js";

import {
    getDecision
}
from "./finalDecision.js";

import {
    getTrendStrength
}
from "./trendStrength.js";

import {
    calculateConfidenceV2
}
from "./confidenceEngineV2.js";

import {
    calculateRankingScore
}
from "./rankingEngine.js";

import {
    analyzeAlignment
}
from "./alignmentEngineReal.js";

console.log("");
console.log("=================================");
console.log("LIVE MARKET ANALYSIS");
console.log("=================================");
console.log("");

try {

    // =====================================
    // LIVE DATA
    // =====================================

    const quote =
        getQuote();

    const values =
        getValues();

    const labelsData =
        getLabels();

    // =====================================
    // COLLECT LABELS
    // =====================================

    let allLabels = [];

    for (const study of labelsData.studies) {

        if (!study.labels) continue;

        allLabels.push(
            ...study.labels
        );
    }

    // =====================================
    // TRADE LEVELS
    // =====================================

    const tradeLevels =
        parseLabels(
            allLabels
        );

    console.log(
        "TRADE LEVELS"
    );

    console.log(
        tradeLevels
    );

    const entry =
        tradeLevels.entry;

    const stopLoss =
        tradeLevels.sl;

    const takeProfit =
        tradeLevels.tp2 ||
        tradeLevels.tp1 ||
        tradeLevels.tp3;

    // =====================================
    // RISK REWARD
    // =====================================

    let riskResult = {

        risk: 0,

        reward: 0,

        rr: 0,

        valid: false
    };

    if (

        entry !== null &&
        stopLoss !== null &&
        takeProfit !== null

    ) {

        riskResult =
            calculateRiskReward(

                entry,

                stopLoss,

                takeProfit
            );
    }

    // =====================================
    // TREND DETECTION
    // =====================================

    let trend =
        "unknown";

    let emaFast =
        null;

    let emaSlow =
        null;

    let emaTrend =
        null;

    const sniperStudy =
        values.studies.find(
            study =>
                study.name.includes(
                    "Precision Sniper"
                )
        );

    function parseTvNumber(
        value
    ) {

        if (

            value === null ||
            value === undefined

        ) {

            return null;
        }

        return Number(

            String(value)
                .replace(",", ".")
        );
    }

    if (

        sniperStudy &&
        sniperStudy.values

    ) {

        const v =
            sniperStudy.values;

        emaFast =
            parseTvNumber(
                v["EMA Fast"]
            );

        emaSlow =
            parseTvNumber(
                v["EMA Slow"]
            );

        emaTrend =
            parseTvNumber(
                v["EMA Trend"]
            );

        if (

            emaFast !== null &&
            emaSlow !== null &&
            emaTrend !== null

        ) {

            if (

                emaFast >
                emaSlow &&

                emaSlow >
                emaTrend

            ) {

                trend =
                    "bullish";
            }

            else if (

                emaFast <
                emaSlow &&

                emaSlow <
                emaTrend

            ) {

                trend =
                    "bearish";
            }

            else {

                trend =
                    "sideways";
            }
        }
    }

    // =====================================
    // TREND STRENGTH
    // =====================================

    let trendStrength =
        "WEAK";

    if (

        emaFast !== null &&
        emaSlow !== null &&
        emaTrend !== null

    ) {

        trendStrength =
            getTrendStrength(

                emaFast,

                emaSlow,

                emaTrend
            );
    }

    // =====================================
    // ALIGNMENT ENGINE
    // =====================================

    // sementara memakai trend utama
    // nanti diganti M15/H1/H4 asli

    const m15Trend =
        trend;

    const h1Trend =
        trend;

    const h4Trend =
        trend;

    const alignmentResult =
        analyzeAlignment(

            m15Trend,

            h1Trend,

            h4Trend
        );

    const aligned =
        alignmentResult.aligned;

    // =====================================
    // CONFIDENCE V2
    // =====================================

    const confidenceResult =
        calculateConfidenceV2({

            trend,

            aligned,

            rr:
                riskResult.rr,

            validTrade:
                tradeLevels.valid,

            trendStrength
        });

    // =====================================
    // DECISION
    // =====================================

    const decision =

        riskResult.valid

            ? getDecision(

                trend,

                confidenceResult.confidence,

                riskResult.rr

            )

            : "NO_TRADE";

    // =====================================
    // RANKING SCORE
    // =====================================

    const rankingScore =
        calculateRankingScore({

            confidence:
                confidenceResult.confidence,

            rr:
                riskResult.rr,

            trendStrength,

            aligned,

            decision
        });

    // =====================================
    // FINAL RESULT
    // =====================================

    const result = {

        symbol:
            quote.symbol,

        exchange:
            quote.exchange,

        currentPrice:
            quote.close,

        trend,

        trendStrength,

        aligned,

        alignmentScore:
            alignmentResult.score,

        dominantTrend:
            alignmentResult.dominantTrend,

        m15Trend,

        h1Trend,

        h4Trend,

        confidence:
            confidenceResult.confidence,

        grade:
            confidenceResult.grade,

        emaFast,

        emaSlow,

        emaTrend,

        entry,

        stopLoss,

        takeProfit,

        risk:
            riskResult.risk,

        reward:
            riskResult.reward,

        rr:
            riskResult.rr,

        rrValid:
            riskResult.valid,

        validTrade:
            tradeLevels.valid,

        rankingScore,

        decision
    };

    console.log("");
    console.log(result);
    console.log("");

}
catch (error) {

    console.log("");
    console.log(
        "ANALYSIS FAILED"
    );

    console.error(
        error
    );

    console.log("");
}