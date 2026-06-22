import {

    loadMemory

}
from "./tradeMemory.js";

export function analyzeRegimePerformance() {

    const trades =
        loadMemory();

    const db = {};

    for (

        const trade
        of trades

    ) {

        if (

            !db[
                trade.regime
            ]

        ) {

            db[
                trade.regime
            ] = {

                trades: 0,

                pnl: 0
            };
        }

        db[
            trade.regime
        ].trades++;

        db[
            trade.regime
        ].pnl +=

            trade.pnl;
    }

    return db;
}