export function calculatePerformance(
    positions = []
) {

    const winners =
        positions.filter(
            p => p.pnl > 0
        );

    const losers =
        positions.filter(
            p => p.pnl <= 0
        );

    const totalPnL =
        positions.reduce(
            (sum, p) => sum + p.pnl,
            0
        );

    return {

        positions:
            positions.length,

        winners:
            winners.length,

        losers:
            losers.length,

        totalPnL:
            Number(
                totalPnL.toFixed(2)
            )
    };
}

export const calculatePaperPerformance =
    calculatePerformance;