import fs from "fs";

export function buildTradeIntelligence() {

    const trades =
        JSON.parse(
            fs.readFileSync(
                "./data/trade_memory.json",
                "utf8"
            )
        );

    const winners =
        trades.filter(
            t => t.pnl > 0
        );

    const losers =
        trades.filter(
            t => t.pnl <= 0
        );

    const avgWin =
        winners.reduce(
            (s,t)=>s+t.pnl,
            0
        ) /
        winners.length;

    const avgLoss =
        losers.reduce(
            (s,t)=>s+t.pnl,
            0
        ) /
        losers.length;

    return {

        trades:
            trades.length,

        avgWin:
            Number(
                avgWin.toFixed(2)
            ),

        avgLoss:
            Number(
                avgLoss.toFixed(2)
            ),

        bestTrade:
            Math.max(
                ...trades.map(
                    x=>x.pnl
                )
            ),

        worstTrade:
            Math.min(
                ...trades.map(
                    x=>x.pnl
                )
            )
    };
}