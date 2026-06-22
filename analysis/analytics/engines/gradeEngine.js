export function gradeTrade({

    confidence,

    rr,

    regime

}) {

    let score = 0;

    score += confidence;

    score += rr * 10;

    if (
        regime ===
        "TRENDING"
    ) {

        score += 10;
    }

    if (
        score >= 110
    ) {

        return "A";
    }

    if (
        score >= 90
    ) {

        return "B";
    }

    if (
        score >= 70
    ) {

        return "C";
    }

    return "D";
}