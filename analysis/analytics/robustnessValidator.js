export function robustnessValidator({

    profitFactor,

    winRate,

    expectancy,

    maxDrawdown

}) {

    let score = 0;

    /*
    Profit Factor
    */

    score +=

        Math.min(

            profitFactor *
            25,

            40

        );

    /*
    Win Rate
    */

    score +=

        winRate *
        0.3;

    /*
    Expectancy
    */

    score +=

        expectancy *
        30;

    /*
    Drawdown
    */

    score -=

        maxDrawdown *
        0.8;

    let grade = "F";

    if (
        score >= 85
    ) {

        grade = "A";
    }

    else if (
        score >= 75
    ) {

        grade = "B";
    }

    else if (
        score >= 65
    ) {

        grade = "C";
    }

    else if (
        score >= 50
    ) {

        grade = "D";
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