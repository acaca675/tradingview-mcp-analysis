import { MASTER_CONFIG } from "../config/masterConfig.js";

export function tradingDecision(
    report
) {

    const reasons = [];

    let score = 0;

    if (
        report.confidence >=
        CONFIG.minConfidence
    ) {

        score += 30;

        reasons.push(
            "High Confidence"
        );
    }

    if (
        report.regime ===
        "TRENDING"
    ) {

        score += 20;

        reasons.push(
            "Trending Market"
        );
    }

    if (
        report.trend ===
        "BULLISH"
    ) {

        score += 20;

        reasons.push(
            "Bullish Trend"
        );
    }

    if (
        report.volume ===
        "HIGH"
    ) {

        score += 15;

        reasons.push(
            "Strong Volume"
        );
    }

    if (
        report.structure ===
        "HH_HL"
    ) {

        score += 15;

        reasons.push(
            "Bullish Structure"
        );
    }

    let decision =
        "NO_TRADE";

    if (
        score >= 70
    ) {

        decision =
            "BUY";
    }

    return {

        score,

        decision,

        reasons
    };
}