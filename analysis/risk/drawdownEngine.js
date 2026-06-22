export function calculateDrawdown(
    equityCurve
) {

    let peak =
        equityCurve[0];

    let maxDrawdown = 0;

    for (
        const equity
        of equityCurve
    ) {

        if (
            equity > peak
        ) {

            peak = equity;
        }

        const drawdown =
            (
                (peak - equity)
                / peak
            ) * 100;

        if (
            drawdown >
            maxDrawdown
        ) {

            maxDrawdown =
                drawdown;
        }
    }

    const currentEquity =
        equityCurve[
            equityCurve.length - 1
        ];

    const currentDrawdown =
        (
            (peak - currentEquity)
            / peak
        ) * 100;

    return {

        maxDrawdown:
            Number(
                maxDrawdown.toFixed(2)
            ),

        currentDrawdown:
            Number(
                currentDrawdown.toFixed(2)
            )
    };
}