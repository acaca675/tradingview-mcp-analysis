export function monitorPortfolio(

    positions

) {

    let totalPnL = 0;

    for (

        const position
        of positions

    ) {

        totalPnL +=
            position.pnlPercent;
    }

    return {

        activePositions:

            positions.length,

        portfolioPnL:

            Number(
                totalPnL.toFixed(
                    2
                )
            ),

        positions
    };
}