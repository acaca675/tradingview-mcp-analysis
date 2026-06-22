export function calculateRiskOfRuin({

    winRate,

    riskReward,

    capitalRiskPerTrade

}) {

    const p =
        winRate / 100;

    const q =
        1 - p;

    if (
        p <= q
    ) {

        return 100;
    }

    const edge =

        p -

        (
            q /
            riskReward
        );

    const riskOfRuin =

        Math.pow(

            (
                q / p
            ),

            (
                100 /
                capitalRiskPerTrade
            )

        ) *

        100;

    return Number(

        Math.max(
            0,
            Math.min(
                100,
                riskOfRuin
            )
        )
        .toFixed(2)
    );
}