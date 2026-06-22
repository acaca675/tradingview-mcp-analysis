export function executionChecklist({

    trend,

    volume,

    confidence,

    riskReward

}) {

    const checks = {

        trendAligned:

            trend ===
            "BULLISH",

        volumeConfirmed:

            volume ===
            "HIGH"

            ||

            volume ===
            "EXTREME",

        confidenceValid:

            confidence >= 70,

        rrValid:

            riskReward >= 2
    };

    const score =

        Object.values(
            checks
        )

        .filter(Boolean)

        .length;

    return {

        checks,

        score,

        approved:
            score >= 3
    };
}