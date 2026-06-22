export function riskOfRuin({

    winRate,

    riskReward,

    capitalRisk

}) {

    const p =
        winRate / 100;

    const q =
        1 - p;

    const edge =

        p * riskReward -

        q;

    if (
        edge <= 0
    ) {

        return {
            ruinProbability: 100
        };
    }

    const ruin =

        Math.pow(

            q / p,

            capitalRisk
        ) * 100;

    return {

        ruinProbability:

            Number(

                ruin.toFixed(2)
            )
    };
}