export function calculateSystemScore({

    profitFactor,

    winRate,

    expectancy,

    sharpeRatio,

    recoveryFactor

}) {

    let score = 0;

    score +=
        profitFactor * 20;

    score +=
        winRate * 0.3;

    score +=
        expectancy * 50;

    score +=
        sharpeRatio * 25;

    score +=
        recoveryFactor * 10;

    return Number(
        score.toFixed(2)
    );
}

export function systemGrade(
    score
) {

    if (score >= 180)
        return "A+";

    if (score >= 150)
        return "A";

    if (score >= 120)
        return "B";

    if (score >= 90)
        return "C";

    return "FAIL";
}