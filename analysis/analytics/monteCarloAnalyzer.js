export function monteCarloAnalyze(

    trades,

    simulations = 1000

) {

    const returns =
        trades.map(
            t => t.pnl
        );

    const outcomes = [];

    for (

        let i = 0;
        i < simulations;
        i++

    ) {

        let equity = 0;

        for (

            let j = 0;
            j < returns.length;
            j++

        ) {

            const randomIndex =

                Math.floor(

                    Math.random() *
                    returns.length
                );

            equity +=

                returns[
                    randomIndex
                ];
        }

        outcomes.push(
            equity
        );
    }

    const avg =

        outcomes.reduce(
            (a,b)=>a+b,
            0
        ) / outcomes.length;

    const worst =
        Math.min(
            ...outcomes
        );

    const best =
        Math.max(
            ...outcomes
        );

    return {

        simulations,

        averageReturn:

            Number(
                avg.toFixed(
                    2
                )
            ),

        worstCase:

            Number(
                worst.toFixed(
                    2
                )
            ),

        bestCase:

            Number(
                best.toFixed(
                    2
                )
            )
    };
}