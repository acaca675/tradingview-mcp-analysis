export function
calculateRiskOfRuin({

    winRate,

    rr,

    riskPercent

}) {

    const edge =

        (
            winRate / 100
        )
        *
        rr

        -

        (
            1 -
            winRate / 100
        );

    const ruin =

        Math.exp(

            (
                -2 *
                edge
            )

            /

            (
                riskPercent /
                100
            )
        );

    return {

        edge:
            edge.toFixed(4),

        riskOfRuin:

            (
                ruin *
                100
            ).toFixed(4)

            + "%"
    };
}