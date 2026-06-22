export function rebalancePortfolio(
    portfolio,
    rankings
) {

    const totalScore =
        rankings.reduce(
            (sum, asset) =>
                sum + asset.score,
            0
        );

    return rankings.map(
        asset => {

            const targetWeight =
                (
                    asset.score /
                    totalScore
                ) * 100;

            const currentWeight =
                portfolio[
                    asset.symbol
                ] || 0;

            const difference =
                targetWeight -
                currentWeight;

            return {

                symbol:
                    asset.symbol,

                currentWeight:
                    currentWeight.toFixed(2),

                targetWeight:
                    targetWeight.toFixed(2),

                rebalance:
                    difference.toFixed(2)
            };
        }
    );
}