export function optimizeStrategy(
    results
) {

    let best =
        results[0];

    let bestScore =
        0;

    for (
        const strategy
        of results
    ) {

        const score =

            strategy.winRate *

            strategy.profitFactor *

            (
                strategy.expectancy +
                1
            );

        if (
            score >
            bestScore
        ) {

            bestScore =
                score;

            best =
                strategy;
        }
    }

    return {

        bestStrategy:
            best.strategy,

        score:
            Number(
                bestScore.toFixed(
                    2
                )
            )
    };
}