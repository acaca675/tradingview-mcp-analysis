export function getTrendStrength(
    emaFast,
    emaSlow,
    emaTrend
) {

    const diffFastSlow =
        Math.abs(
            emaFast - emaSlow
        );

    const diffSlowTrend =
        Math.abs(
            emaSlow - emaTrend
        );

    const totalDistance =
        diffFastSlow +
        diffSlowTrend;

    if (totalDistance > 0.01) {
        return "STRONG";
    }

    if (totalDistance > 0.003) {
        return "MODERATE";
    }

    return "WEAK";
}