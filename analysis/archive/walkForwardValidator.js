export function walkForwardValidate(
    trades
) {

    const split =
        Math.floor(

            trades.length *
            0.7
        );

    const train =
        trades.slice(
            0,
            split
        );

    const test =
        trades.slice(
            split
        );

    const trainPnL =
        train.reduce(

            (s,t)=>

                s+t.pnl,

            0
        );

    const testPnL =
        test.reduce(

            (s,t)=>

                s+t.pnl,

            0
        );

    return {

        trainTrades:
            train.length,

        testTrades:
            test.length,

        trainPnL:
            Number(
                trainPnL.toFixed(
                    2
                )
            ),

        testPnL:
            Number(
                testPnL.toFixed(
                    2
                )
            ),

        passed:
            testPnL > 0
    };
}