export function buildDashboard({

    equity,

    drawdown,

    portfolio,

    activeTrades

}) {

    return {

        date:

            new Date()

            .toLocaleDateString(),

        equity,

        drawdown,

        portfolioSize:

            portfolio.length,

        activeTrades:

            activeTrades.activeTrades,

        totalPnL:

            activeTrades.totalPnL
    };
}