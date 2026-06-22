export function buildPortfolioDecision(

    opportunities

) {

    const results =

        opportunities.map(

            asset => {

                let decision =
                    "WAIT";

                if (

                    asset.confidence >= 80

                    &&

                    asset.rr >= 2

                ) {

                    decision =
                        "BUY";
                }

                else if (

                    asset.confidence >= 70

                    &&

                    asset.rr >= 1.5

                ) {

                    decision =
                        "WATCH";
                }

                return {

                    ...asset,

                    decision
                };
            }
        );

    results.sort(

        (a,b)=>

            b.confidence -

            a.confidence
    );

    return results;
}