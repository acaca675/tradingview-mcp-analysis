export function buildWeights(

    strategies

) {

    return strategies.map(

        strategy => {

            let weight = 1;

            if (
                strategy.winRate >
                60
            ) {

                weight += 0.5;
            }

            if (
                strategy.profitFactor >
                1.5
            ) {

                weight += 0.5;
            }

            if (
                strategy.totalPnL >
                0
            ) {

                weight += 0.25;
            }

            return {

                strategy:
                    strategy.strategy,

                weight:
                    Number(
                        weight.toFixed(
                            2
                        )
                    ),

                winRate:
                    strategy.winRate,

                profitFactor:
                    strategy.profitFactor
            };
        }
    )

    .sort(

        (a,b)=>

            b.weight -
            a.weight
    );
}