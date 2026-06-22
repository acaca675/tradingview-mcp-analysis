export function detectSupportResistance(
    bars
) {

    const highs =
        bars.map(
            b => b.high
        );

    const lows =
        bars.map(
            b => b.low
        );

    const resistance =
        Math.max(
            ...highs.slice(-50)
        );

    const support =
        Math.min(
            ...lows.slice(-50)
        );

    const currentPrice =
        bars[
            bars.length - 1
        ].close;

    const distanceToSupport =

        (
            (
                currentPrice -
                support
            )

            /

            currentPrice
        ) * 100;

    const distanceToResistance =

        (
            (
                resistance -
                currentPrice
            )

            /

            currentPrice
        ) * 100;

    return {

        support:
            Number(
                support.toFixed(2)
            ),

        resistance:
            Number(
                resistance.toFixed(2)
            ),

        distanceToSupport:
            Number(
                distanceToSupport
                    .toFixed(2)
            ),

        distanceToResistance:
            Number(
                distanceToResistance
                    .toFixed(2)
            )
    };
}