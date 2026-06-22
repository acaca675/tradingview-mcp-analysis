export function adaptiveAllocate({

    capital,

    assets

}) {

    const totalScore =

        assets.reduce(

            (sum,a)=>

                sum +
                a.score,

            0
        );

    return assets.map(

        asset => {

            const weight =

                asset.score /
                totalScore;

            return {

                symbol:
                    asset.symbol,

                allocation:
                    Number(

                        (
                            capital *
                            weight
                        )
                        .toFixed(2)
                    ),

                weight:
                    Number(

                        (
                            weight *
                            100
                        )
                        .toFixed(2)
                    )
            };
        }
    );
}