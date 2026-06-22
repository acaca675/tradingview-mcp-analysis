import {
    loadTrades
}
from "./tradeDatabase.js";

export function analyzeTrades() {

    const trades =
        loadTrades();

    const wins =
        trades.filter(
            t => t.pnl > 0
        );

    const losses =
        trades.filter(
            t => t.pnl <= 0
        );

    const totalPnL =
        trades.reduce(
            (a,b)=>
            a + b.pnl,
            0
        );

    return {

        totalTrades:
            trades.length,

        winRate:
            trades.length
            ?
            Number(
                (
                    wins.length /
                    trades.length *
                    100
                ).toFixed(2)
            )
            :
            0,

        totalPnL:
            Number(
                totalPnL.toFixed(2)
            ),

        avgPnL:
            trades.length
            ?
            Number(
                (
                    totalPnL /
                    trades.length
                ).toFixed(2)
            )
            :
            0
    };
}