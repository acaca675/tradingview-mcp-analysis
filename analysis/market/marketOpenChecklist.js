export function marketOpenChecklist({

    marketHealth,

    portfolioRisk,

    drawdown,

    edgeStatus

}) {

    const checks = {

        marketHealthy:

            marketHealth ===
            "HEALTHY",

        portfolioSafe:

            portfolioRisk !==
            "HIGH",

        drawdownSafe:

            drawdown < 10,

        edgeImproving:

            edgeStatus ===
            "IMPROVING"
    };

    const passed =

        Object.values(
            checks
        )

        .filter(Boolean)

        .length;

    return {

        checks,

        passed,

        tradingAllowed:

            passed >= 3
    };
}