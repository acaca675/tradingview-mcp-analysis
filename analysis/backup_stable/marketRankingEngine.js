export function rankMarkets(

    assets

) {

    return assets

        .sort(

            (a,b)=>

                b.score -
                a.score
        )

        .slice(
            0,
            5
        );
}