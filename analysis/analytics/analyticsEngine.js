export function analyzeJournal(
    trades
) {

    const totalTrades =
        trades.length;

    const wins =
        trades.filter(
            trade =>
                trade.pnl > 0
        );

    const losses =
        trades.filter(
            trade =>
                trade.pnl <= 0
        );

    const totalProfit =
        wins.reduce(
            (sum, trade) =>
                sum + trade.pnl,
            0
        );

    const totalLoss =
        Math.abs(

            losses.reduce(
                (sum, trade) =>
                    sum + trade.pnl,
                0
            )
        );

    const winRate =
        totalTrades > 0

            ? (
                wins.length /
                totalTrades *
                100
            ).toFixed(2)

            : 0;

    const profitFactor =
        totalLoss > 0

            ? (
                totalProfit /
                totalLoss
            ).toFixed(2)

            : "Infinity";

    const avgWin =
        wins.length > 0

            ? (
                totalProfit /
                wins.length
            ).toFixed(2)

            : 0;

    const avgLoss =
        losses.length > 0

            ? (
                totalLoss /
                losses.length
            ).toFixed(2)

            : 0;

    const expectancy =
        (
            (
                Number(winRate) / 100
            ) *
            Number(avgWin)
        )
        -
        (
            (
                1 -
                Number(winRate) / 100
            ) *
            Number(avgLoss)
        );

    return {

        totalTrades,

        wins:
            wins.length,

        losses:
            losses.length,

        winRate:
            `${winRate}%`,

        totalProfit,

        totalLoss,

        profitFactor,

        avgWin,

        avgLoss,

        expectancy:
            expectancy.toFixed(2)
    };
}