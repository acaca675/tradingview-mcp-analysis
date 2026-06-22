export function calculateConfidence({

    structure,

    volume,

    trendStrength,

    alignment

}) {

    let score = 0;

    score +=
        structure.score * 0.35;

    score +=
        volume.score * 0.20;

    score +=
        trendStrength * 0.30;

    score +=
        alignment
            ? 15
            : 0;

    return Math.min(

        100,

        Number(
            score.toFixed(2)
        )
    );
}