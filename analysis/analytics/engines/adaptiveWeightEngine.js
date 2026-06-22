import {
    analyzeStrategyWinRate
}
from "./strategyWinRateDB.js";

export function calculateAdaptiveWeights() {

    const ranking =
        analyzeStrategyWinRate();

    return ranking.map(

        strategy => {

            let weight = 1;

            if (
                strategy.winRate >= 60
            ) {

                weight = 1.5;
            }

            else if (
                strategy.winRate >= 55
            ) {

                weight = 1.25;
            }

            else if (
                strategy.winRate >= 50
            ) {

                weight = 1;
            }

            else if (
                strategy.winRate >= 45
            ) {

                weight = 0.75;
            }

            else {

                weight = 0.5;
            }

            return {

                strategy:
                    strategy.strategy,

                winRate:
                    strategy.winRate,

                weight
            };
        }
    );
}