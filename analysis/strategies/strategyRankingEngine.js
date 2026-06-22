import {
    strategyDB
}
from "./strategyPerformanceDB.js";

export function rankStrategies() {

    const results = [];

    for (
        const strategy
        in strategyDB
    ) {

        const data =
            strategyDB[
                strategy
            ];

        const winRate =

            (
                data.wins /
                data.trades
            ) * 100;

        const score =

            winRate +

            data.profitFactor * 20 +

            data.avgReturn * 5;

        results.push({

            strategy,

            score:
                Number(
                    score.toFixed(
                        2
                    )
                )
        });
    }

    results.sort(

        (a,b)=>

            b.score -
            a.score
    );

    return results;
}