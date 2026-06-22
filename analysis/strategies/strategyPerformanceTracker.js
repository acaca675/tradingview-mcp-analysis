export function trackStrategy(

    trades

) {

    const wins =
        trades.filter(

            t => t.pnl > 0
        );

    const losses =
        trades.filter(

            t => t.pnl <= 0
        );

    const winRate =

        trades.length > 0

        ?

        (
            wins.length /
            trades.length *
            100
        )

        : 0;

    const totalPnL =

        trades.reduce(

            (sum,t)=>

                sum +
                t.pnl,

            0
        );

    return {

        trades:
            trades.length,

        wins:
            wins.length,

        losses:
            losses.length,

        winRate:
            Number(
                winRate.toFixed(2)
            ),

        totalPnL:
            Number(
                totalPnL.toFixed(2)
            )
    };
}