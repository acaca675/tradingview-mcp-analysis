export function walkForwardOptimize(

    closes

) {

    const split =
        Math.floor(

            closes.length *
            0.7
        );

    const train =
        closes.slice(
            0,
            split
        );

    const test =
        closes.slice(
            split
        );

    return {

        trainBars:
            train.length,

        testBars:
            test.length,

        valid:
            test.length >
            20
    };
}