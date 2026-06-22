export function calculateRankingScore({

    confidence,

    rr,

    trendStrength,

    aligned,

    decision

}) {

    let score = 0;

    // =====================
    // Confidence
    // Maksimum 100 poin
    // =====================

    score += confidence;

    // =====================
    // Risk Reward
    // Maksimum 50 poin
    // =====================

    score += rr * 20;

    // =====================
    // Trend Strength
    // =====================

    if (
        trendStrength ===
        "STRONG"
    ) {

        score += 20;
    }

    else if (
        trendStrength ===
        "MODERATE"
    ) {

        score += 10;
    }

    else {

        score += 5;
    }

    // =====================
    // Alignment
    // =====================

    if (aligned) {

        score += 25;
    }

    // =====================
    // BUY / SELL valid
    // =====================

    if (

        decision === "BUY" ||

        decision === "SELL"

    ) {

        score += 15;
    }

    return Number(
        score.toFixed(2)
    );
}