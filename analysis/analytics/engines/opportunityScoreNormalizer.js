export function normalizeOpportunity(

    score,

    maxScore = 100

) {

    const normalized =

        Math.max(

            0,

            Math.min(
                maxScore,
                score
            )
        );

    return Number(
        normalized.toFixed(
            2
        )
    );
}