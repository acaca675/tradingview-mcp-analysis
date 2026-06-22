export function calculateConfidenceV4({

    trendStrength,

    compressionScore,

    volumeScore,

    context

}) {

    let score = 0;

    score +=
        Math.min(
            trendStrength,
            25
        );

    score +=
        Math.min(
            compressionScore,
            15
        );

    score +=
        Math.min(
            volumeScore,
            20
        );

    if (

        context ===
        "BULLISH_AT_SUPPORT"

    ) {

        score += 40;
    }

    else if (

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


export function calculateConfidence(
    input = {}
) {

    return calculateConfidenceV4({

        trendStrength:
            input.trendStrength ?? 50,

        compressionScore:
            input.compressionScore ?? 5,

        volumeScore:
            input.volumeScore ?? 10,

        context:
            input.context ?? "NEUTRAL"
    });
}