import {
    calculatePositionSize
}
from "./portfolioManager.js";

export function buildPortfolio({

    capital,

    riskPercent,

    setups

}) {

    const portfolio = [];

    for (
        const setup
        of setups
    ) {

        const sizing =
            calculatePositionSize({

                capital,

                riskPercent,

                entry:
                    setup.entry,

                stopLoss:
                    setup.stopLoss
            });

        portfolio.push({

            symbol:
                setup.symbol,

            trend:
                setup.trend,

            confidence:
                setup.confidence,

            rr:
                setup.rr,

            rankingScore:
                setup.rankingScore,

            positionSize:
                sizing.positionSize,

            riskAmount:
                sizing.riskAmount,

            valid:
                sizing.valid
        });
    }

    portfolio.sort(

        (a, b) =>

            b.rankingScore -
            a.rankingScore
    );

    return portfolio;
}