export function calculateHeat(
    positions
) {

    let totalRisk = 0;

    for (
        const position
        of positions
    ) {

        totalRisk +=
            position.riskPercent;
    }

    return {

        heat:
            totalRisk,

        safe:
            totalRisk <= 5
    };
}