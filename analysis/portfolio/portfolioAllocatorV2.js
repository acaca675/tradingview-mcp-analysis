export function allocatePortfolio(

    capital,

    assets

) {

    const totalScore =
        assets.reduce(

            (sum, asset) =>

                sum +
                asset.score,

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

                weight:
                    (
                        weight * 100
                    ).toFixed(2)
                    + "%",

                allocation:
                    (
                        capital *
                        weight
                    ).toFixed(2)
            };
        }
    );
}