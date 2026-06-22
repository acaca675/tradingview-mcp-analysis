export function allocatePortfolioV3({

    capital,

    assets,

    riskPercent

}) {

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

            const allocation =
                capital *
                weight;

            const riskCapital =
                allocation *
                (
                    riskPercent /
                    100
                );

            return {

                symbol:
                    asset.symbol,

                score:
                    asset.score,

                allocation:
                    Number(
                        allocation.toFixed(
                            2
                        )
                    ),

                riskCapital:
                    Number(
                        riskCapital.toFixed(
                            2
                        )
                    )
            };
        }
    );
}