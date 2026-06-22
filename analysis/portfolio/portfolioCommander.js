export function buildPortfolioPlan({

    capital,

    decisions

}) {

    const buys =
        decisions.filter(

            x =>
                x.decision ===
                "BUY"
        );

    const allocation =

        buys.length > 0

        ?

        capital /
        buys.length

        :

        0;

    return buys.map(

        asset => ({

            symbol:
                asset.symbol,

            allocation:
                Number(
                    allocation
                    .toFixed(2)
                ),

            confidence:
                asset.confidence,

            rr:
                asset.rr
        })
    );
}