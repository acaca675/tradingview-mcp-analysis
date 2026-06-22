export function monteCarloV2(
    trades,
    runs = 1000
) {

    const outcomes = [];

    for (
        let i = 0;
        i < runs;
        i++
    ) {

        let equity =
            10000;

        for (
            let j = 0;
            j < trades.length;
            j++
        ) {

            const trade =

                trades[
                    Math.floor(

                        Math.random() *

                        trades.length
                    )
                ];

            equity *=

                (
                    1 +
                    trade.pnl /
                    100
                );
        }

        outcomes.push(
            equity
        );
    }

    outcomes.sort(
        (a,b)=>a-b
    );

    return {

        worst:
            Number(
                outcomes[0]
                    .toFixed(2)
            ),

        median:
            Number(
                outcomes[
                    Math.floor(
                        outcomes.length/2
                    )
                ]
                .toFixed(2)
            ),

        best:
            Number(
                outcomes[
                    outcomes.length-1
                ]
                .toFixed(2)
            )
    };
}