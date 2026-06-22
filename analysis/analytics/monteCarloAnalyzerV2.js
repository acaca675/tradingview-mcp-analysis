export function monteCarloAnalyzerV2(

    returns,

    simulations = 1000

) {

    const outcomes = [];

    for (

        let sim = 0;
        sim < simulations;
        sim++

    ) {

        let equity = 100;

        const shuffled =
            [...returns];

        /*
        Fisher-Yates Shuffle
        */

        for (

            let i =
                shuffled.length - 1;

            i > 0;

            i--

        ) {

            const j =
                Math.floor(

                    Math.random() *
                    (i + 1)

                );

            [

                shuffled[i],
                shuffled[j]

            ] = [

                shuffled[j],
                shuffled[i]

            ];
        }

        for (

            const r
            of shuffled

        ) {

            equity *=

                (
                    1 +
                    r / 100
                );
        }

        outcomes.push(

            equity - 100
        );
    }

    outcomes.sort(

        (a,b) =>
            a - b
    );

    const worst =

        outcomes[
            Math.floor(
                simulations * 0.05
            )
        ];

    const median =

        outcomes[
            Math.floor(
                simulations * 0.50
            )
        ];

    const best =

        outcomes[
            Math.floor(
                simulations * 0.95
            )
        ];

    return {

        simulations,

        worst:
            Number(
                worst.toFixed(2)
            ),

        median:
            Number(
                median.toFixed(2)
            ),

        best:
            Number(
                best.toFixed(2)
            )
    };
}