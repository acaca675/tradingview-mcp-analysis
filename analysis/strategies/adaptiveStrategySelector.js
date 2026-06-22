import {
    rankStrategies
}
from "./strategyRankingEngine.js";

export function selectBestStrategy(

    regime

) {

    const ranking =
        rankStrategies();

    if (

        regime ===
        "TRENDING"

    ) {

        const trendOnly =

            ranking.filter(

                x =>

                x.strategy ===
                "EMA_TREND"

                ||

                x.strategy ===
                "BREAKOUT"
            );

        return trendOnly[0];
    }

    if (

        regime ===
        "RANGING"

    ) {

        return {

            strategy:
                "MEAN_REVERSION"
        };
    }

    return ranking[0];
}