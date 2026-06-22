export function estimateSurvival({

    capital,

    riskPercent,

    maxLosingStreak

}) {

    let equity =
        capital;

    for (

        let i = 0;

        i < maxLosingStreak;

        i++

    ) {

        equity -=

            equity *

            (
                riskPercent /
                100
            );
    }

    return {

        startingCapital:
            capital,

        endingCapital:

            Number(

                equity.toFixed(
                    2
                )
            ),

        drawdown:

            Number(

                (
                    (
                        capital -
                        equity
                    )

                    /

                    capital

                ) * 100

            )
    };
}