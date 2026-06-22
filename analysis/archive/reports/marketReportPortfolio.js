export function buildPortfolioReport(

    reports

) {

    const ranked =

        reports

            .sort(

                (a,b)=>

                    b.confidence -
                    a.confidence
            );

    const best =
        ranked[0];

    return {

        totalMarkets:

            ranked.length,

        bestOpportunity:

            best.symbol,

        reports:
            ranked
    };
}