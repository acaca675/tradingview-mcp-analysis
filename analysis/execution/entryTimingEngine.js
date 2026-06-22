export function analyzeEntryTiming({

    currentPrice,

    support,

    resistance

}) {

    const supportDistance =

        (
            (
                currentPrice -
                support
            )

            /

            support
        ) * 100;

    const resistanceDistance =

        (
            (
                resistance -
                currentPrice
            )

            /

            currentPrice
        ) * 100;

    if (
        supportDistance < 3
    ) {

        return {

            timing:
                "BUY_ZONE",

            idealEntry:
                currentPrice
        };
    }

    if (
        resistanceDistance < 3
    ) {

        return {

            timing:
                "TAKE_PROFIT_ZONE",

            idealEntry:
                null
        };
    }

    return {

        timing:
            "WAIT_PULLBACK",

        idealEntry:

            Number(

                (
                    support * 1.01
                ).toFixed(2)
            )
    };
}