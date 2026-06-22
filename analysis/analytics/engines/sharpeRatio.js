export function calculateSharpeRatio(

    returns,

    riskFreeRate = 0

) {

    if (

        !returns ||

        returns.length < 2

    ) {

        return 0;
    }

    const mean =

        returns.reduce(

            (a,b) => a + b,

            0

        ) /

        returns.length;

    const variance =

        returns.reduce(

            (sum,r) =>

                sum +

                Math.pow(

                    r - mean,

                    2

                ),

            0

        ) /

        (returns.length - 1);

    const stdDev =

        Math.sqrt(
            variance
        );

    if (
        stdDev === 0
    ) {

        return 0;
    }

    const sharpe =

        (
            mean -
            riskFreeRate
        ) /

        stdDev;

    return Number(
        sharpe.toFixed(2)
    );
}