export function rankOpportunities(

    assets

) {

    const ranked =
        assets.map(

            asset => {

                let score = 0;

                score +=
                    asset.confidence;

                if (

                    asset.trend ===
                    "BULLISH"

                ) {

                    score += 10;
                }

                if (

                    asset.context
                    .includes(
                        "SUPPORT"
                    )

                ) {

                    score += 10;
                }

                return {

                    ...asset,

                    opportunityScore:
                        score
                };
            }
        );

    ranked.sort(

        (a,b)=>

            b.opportunityScore -

            a.opportunityScore
    );

    return ranked;
}