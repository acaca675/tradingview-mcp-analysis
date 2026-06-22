export function forecastPortfolio(

    currentCapital,

    monthlyReturn,

    months

) {

    const result = [];

    let capital =
        currentCapital;

    for (

        let i = 1;
        i <= months;
        i++

    ) {

        capital *=

            (
                1 +
                monthlyReturn /
                100
            );

        result.push({

            month: i,

            capital:

                Number(
                    capital.toFixed(
                        2
                    )
                )
        });
    }

    return result;
}