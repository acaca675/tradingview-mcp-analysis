export function analyzePortfolio(
    positions
) {

    const largest =
        positions.reduce(

            (a,b)=>

                a.allocation >
                b.allocation

                    ? a
                    : b
        );

    const totalExposure =

        positions.reduce(

            (sum,p)=>

                sum +
                p.allocation,

            0
        );

    let risk =
        "LOW";

    if (
        totalExposure > 70
    ) {

        risk =
            "MEDIUM";
    }

    if (
        totalExposure > 90
    ) {

        risk =
            "HIGH";
    }

    return {

        largestPosition:
            largest.symbol,

        allocation:
            largest.allocation,

        totalExposure,

        concentrationRisk:
            risk
    };
}