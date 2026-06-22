import {
    PaperTrading
}
from "./paperTrading.js";

import {
    saveTrade
}
from "./tradeJournal.js";

const portfolio =
    new PaperTrading(
        10000
    );

export function simulateTrade({

    symbol,

    direction,

    entry,

    stopLoss,

    takeProfit,

    size,

    simulatedExit

}) {

    const position =
        portfolio.openPosition({

            symbol,

            direction,

            entry,

            stopLoss,

            takeProfit,

            size
        });

    const closed =
        portfolio.closePosition(

            position.id,

            simulatedExit
        );

    saveTrade({

        symbol,

        direction,

        entry,

        exit:
            simulatedExit,

        pnl:
            closed.pnl,

        result:

            closed.pnl > 0

                ? "WIN"

                : "LOSS"
    });

    return {

        trade:
            closed,

        stats:
            portfolio.getStats()
    };
}