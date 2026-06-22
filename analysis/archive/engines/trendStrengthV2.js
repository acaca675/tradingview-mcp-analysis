export function trendStrength(
    closes
) {

    const fast =
        closes.slice(-20);

    const slow =
        closes.slice(-50);

    const fastAvg =

        fast.reduce(
            (a,b)=>a+b,
            0
        ) / fast.length;

    const slowAvg =

        slow.reduce(
            (a,b)=>a+b,
            0
        ) / slow.length;

    const distance =

        (
            (
                fastAvg -
                slowAvg
            )

            /

            slowAvg

        ) * 100;

    const score =

        Math.min(
            100,

            Math.abs(
                distance
            ) * 10
        );

    return {

        direction:

            distance > 0

                ? "UP"

                : "DOWN",

        strength:

            Number(
                score.toFixed(
                    2
                )
            )
    };
}