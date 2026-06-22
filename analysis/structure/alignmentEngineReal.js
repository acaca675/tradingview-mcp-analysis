export function analyzeAlignment(
    m15,
    h1,
    h4
) {

    let score = 0;

    if (
        m15 === h1
    ) {
        score += 1;
    }

    if (
        h1 === h4
    ) {
        score += 2;
    }

    if (
        m15 === h4
    ) {
        score += 1;
    }

    let aligned =
        score >= 3;

    let dominantTrend =
        "mixed";

    if (

        m15 === h1 &&
        h1 === h4

    ) {

        dominantTrend =
            m15;
    }

    return {

        aligned,

        score,

        dominantTrend,

        trends: {

            M15: m15,

            H1: h1,

            H4: h4
        }
    };
}