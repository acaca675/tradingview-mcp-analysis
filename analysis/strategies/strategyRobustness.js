export function strategyRobustness({

    profitFactor,

    expectancy,

    stability

}) {

    let score = 0;

    score +=
        profitFactor * 30;

    score +=
        expectancy * 50;

    score +=
        stability * 0.2;

    let grade =
        "FAIL";

    if (
        score > 100
    ) {

        grade = "A";
    }

    else if (
        score > 80
    ) {

        grade = "B";
    }

    else if (
        score > 60
    ) {

        grade = "C";
    }

    return {

        score:
            Number(
                score.toFixed(2)
            ),

        grade
    };
}