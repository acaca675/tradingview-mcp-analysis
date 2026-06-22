export function calculateExposure({

    capital,

    positions

}) {

    const exposure =

        positions.reduce(

            (sum,pos)=>

                sum +
                pos.allocation,

            0
        );

    const exposurePercent =

        (
            exposure /
            capital
        ) * 100;

    return {

        exposure,

        exposurePercent:
            Number(
                exposurePercent
                .toFixed(2)
            ),

        safe:
            exposurePercent <= 100
    };
}