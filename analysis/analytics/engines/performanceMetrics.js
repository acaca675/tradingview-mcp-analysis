export function calculateMetrics(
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

    const grossProfit =
        wins.reduce(
            (s,t) =>
                s + t.pnl,
            0
        );

    const grossLoss =
        Math.abs(

            losses.reduce(
                (s,t) =>
                    s + t.pnl,
                0
            )
        );

    const winRate =

        trades.length

        ?

        (
            wins.length /
            trades.length
        ) * 100

        :

        0;

    const profitFactor =

        grossLoss === 0

        ?

        999

        :

        grossProfit /
        grossLoss;

    const avgWin =

        wins.length

        ?

        grossProfit /
        wins.length

        :

        0;

    const avgLoss =

        losses.length

        ?

        grossLoss /
        losses.length

        :

        0;

    const expectancy =

        (
            winRate / 100
        ) * avgWin

        -

        (
            (
                100 -
                winRate
            ) / 100
        ) * avgLoss;

    return {

        trades:
            trades.length,

        wins:
            wins.length,

        losses:
            losses.length,

        winRate:
            Number(
                winRate.toFixed(
                    2
                )
            ),

        profitFactor:
            Number(
                profitFactor.toFixed(
                    2
                )
            ),

        avgWin:
            Number(
                avgWin.toFixed(
                    2
                )
            ),

        avgLoss:
            Number(
                avgLoss.toFixed(
                    2
                )
            ),

        expectancy:
            Number(
                expectancy.toFixed(
                    2
                )
            )
    };
}