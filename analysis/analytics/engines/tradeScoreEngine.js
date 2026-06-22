export function calculateTradeScore({

    confidence,

    rr,

    trendStrength,

    aligned,

    regime

}) {

    let score = 0;

    score += confidence;

    score += rr * 10;

    if (
        trendStrength ===
        "STRONG"
    ) {

        score += 20;
    }

    if (
        aligned
    ) {

        score += 15;
    }

    if (
        regime ===
        "TRENDING"
    ) {

        score += 15;
    }

    let grade = "D";

    if (
        score >= 140
    ) {

        grade = "A+";
    }

    else if (
        score >= 120
    ) {

        grade = "A";
    }

    else if (
        score >= 100
    ) {

        grade = "B";
    }

    else if (
        score >= 80
    ) {

        grade = "C";
    }

    return {

        score:
            Number(
                score.toFixed(
                    2
                )
            ),

        grade
    };
}