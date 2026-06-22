export function calculateConfidenceV4({

    trendStrength = 0,

    compressionScore = 0,

    volumeScore = 0,

    context = "NEUTRAL"

}) {

    let score = 0;

    score += Math.min(
        trendStrength,
        25
    );

    score += Math.min(
        compressionScore,
        15
    );

    score += Math.min(
        volumeScore,
        20
    );

    if (

        context ===
        "BULLISH_AT_SUPPORT"

        ||

        context ===
        "BEARISH_AT_RESISTANCE"

    ) {

        score += 40;

    }

    else {

        score += 10;
    }

    let grade = "D";

    if (
        score >= 85
    ) {

        grade = "A";
    }

    else if (
        score >= 70
    ) {

        grade = "B";
    }

    else if (
        score >= 55
    ) {

        grade = "C";
    }

    return {

        confidence:
            Number(
                score.toFixed(0)
            ),

        grade
    };
}

/*
Compatibility Alias
*/
export const calculateConfidence =
    calculateConfidenceV4;