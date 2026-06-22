export function analyzeVolatility(
    bars
) {

    const ranges =
        bars.slice(-20)
            .map(

                bar =>

                    (
                        (
                            bar.high -
                            bar.low
                        )

                        /

                        bar.close

                    ) * 100
            );

    const avgRange =

        ranges.reduce(
            (a,b)=>a+b,
            0
        ) / ranges.length;

    let state = "NORMAL";
    let score = 60;

    if (avgRange > 4) {

        state =
            "EXTREME";

        score = 100;
    }

    else if (
        avgRange > 2
    ) {

        state =
            "HIGH";

        score = 80;
    }

    else if (
        avgRange < 1
    ) {

        state =
            "LOW";

        score = 40;
    }

    return {

        state,

        score,

        avgRange:

            Number(
                avgRange.toFixed(
                    2
                )
            )
    };
}