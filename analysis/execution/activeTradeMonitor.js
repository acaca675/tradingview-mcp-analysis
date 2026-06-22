export function monitorTrades(

    positions

) {

    const openTrades =

        positions.filter(

            p =>

                p.status ===
                "OPEN"
        );

    const totalPnL =

        openTrades.reduce(

            (sum,p)=>

                sum +
                (p.pnl || 0),

            0
        );

    return {

        activeTrades:
            openTrades.length,

        totalPnL:

            Number(
                totalPnL.toFixed(
                    2
                )
            ),

        trades:
            openTrades
    };
}