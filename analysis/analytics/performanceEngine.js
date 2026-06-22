export function calculatePerformance(
    trades = []
) {

    const closed =
        trades.filter(

            t =>

                t.status ===
                "CLOSED"
        );

    const wins =
        closed.filter(

            t =>

                t.closeReason ===
                "TAKE_PROFIT"
        );

    const losses =
        closed.filter(

            t =>

                t.closeReason ===
                "STOP_LOSS"
        );

    const winRate =
        closed.length === 0

            ? 0

            :

            (
                wins.length
                /
                closed.length
            ) * 100;

    return {

        totalTrades:
            closed.length,

        wins:
            wins.length,

        losses:
            losses.length,

        winRate:
            Number(
                winRate.toFixed(2)
            )
    };
}