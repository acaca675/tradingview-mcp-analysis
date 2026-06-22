export function stressTestPortfolio(

    portfolio,

    crashPercent = 30

) {

    return portfolio.map(

        asset => {

            const stressed =

                asset.allocation *

                (
                    1 -
                    crashPercent /
                    100
                );

            return {

                symbol:
                    asset.symbol,

                original:
                    asset.allocation,

                stressed:

                    Number(

                        stressed.toFixed(
                            2
                        )
                    ),

                loss:

                    Number(

                        (
                            asset.allocation -
                            stressed
                        )
                        .toFixed(
                            2
                        )
                    )
            };
        }
    );
}