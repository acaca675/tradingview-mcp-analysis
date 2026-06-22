export function analyzeCompression(
    bars
) {

    if (bars.length < 30) {

        return {

            state:
                "UNKNOWN",

            compression:
                0,

            score:
                0
        };
    }

    const recent =
        bars.slice(-20);

    const firstHalf =
        recent.slice(0,10);

    const secondHalf =
        recent.slice(10);

    const calcRange = (

        data

    ) => {

        const high =

            Math.max(

                ...data.map(
                    x => x.high
                )
            );

        const low =

            Math.min(

                ...data.map(
                    x => x.low
                )
            );

        return high - low;
    };

    const oldRange =
        calcRange(
            firstHalf
        );

    const newRange =
        calcRange(
            secondHalf
        );

    const compression =

        (
            oldRange -
            newRange
        )

        /

        oldRange

        * 100;

    let state =
        "NORMAL";

    let score =
        50;

    if (

        compression > 60

    ) {

        state =
            "STRONG_COMPRESSION";

        score =
            95;
    }

    else if (

        compression > 35

    ) {

        state =
            "COMPRESSION";

        score =
            80;
    }

    else if (

        compression < -20

    ) {

        state =
            "EXPANSION";

        score =
            90;
    }

    return {

        state,

        compression:

            Number(
                compression.toFixed(
                    2
                )
            ),

        score
    };
}