export function optimizeRegime(

    regimeStats

) {

    const sorted =

        [...regimeStats]

        .sort(

            (a,b)=>

                b.totalPnL -

                a.totalPnL
        );

    return {

        bestRegime:
            sorted[0],

        worstRegime:
            sorted[
                sorted.length - 1
            ]
    };
}