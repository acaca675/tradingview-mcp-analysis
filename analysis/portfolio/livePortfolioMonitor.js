export function monitorPortfolio(
    positions
) {

    const totalPnL =

        positions.reduce(

            (sum,p)=>

                sum +
                p.pnl,

            0
        );

    const winners =

        positions.filter(

            p =>
                p.pnl > 0
        ).length;

    const losers =

        positions.filter(

            p =>
                p.pnl <= 0
        ).length;

    return {

        positions:
            positions.length,

        winners,

        losers,

        totalPnL:
            Number(
                totalPnL.toFixed(
                    2
                )
            )
    };
}