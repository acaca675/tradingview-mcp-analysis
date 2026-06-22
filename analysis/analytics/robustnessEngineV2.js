export function robustnessScore({

    profitFactor,

    winRate,

    expectancy

}) {

    let score = 0;

    score +=
        profitFactor * 40;

    score +=
        winRate * 0.4;

    score +=
        expectancy * 100;

    let grade = "D";

    if(score > 150)
        grade = "A";

    else if(score > 120)
        grade = "B";

    else if(score > 90)
        grade = "C";

    return {

        score:

            Number(
                score.toFixed(2)
            ),

        grade
    };
}