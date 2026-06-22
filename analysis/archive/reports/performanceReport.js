import {
    getJournal
}
from "./tradeJournal.js";

const trades =
    getJournal();

const totalTrades =
    trades.length;

const wins =
    trades.filter(
        trade =>
            trade.pnl > 0
    );

const losses =
    trades.filter(
        trade =>
            trade.pnl <= 0
    );

const totalProfit =
    wins.reduce(
        (sum, trade) =>
            sum + trade.pnl,
        0
    );

const totalLoss =
    Math.abs(

        losses.reduce(
            (sum, trade) =>
                sum + trade.pnl,
            0
        )
    );

const winRate =
    totalTrades > 0

        ? (
            wins.length /
            totalTrades *
            100
        ).toFixed(2)

        : 0;

const profitFactor =
    totalLoss > 0

        ? (
            totalProfit /
            totalLoss
        ).toFixed(2)

        : "Infinity";

const avgWin =
    wins.length > 0

        ? (
            totalProfit /
            wins.length
        ).toFixed(2)

        : 0;

const avgLoss =
    losses.length > 0

        ? (
            totalLoss /
            losses.length
        ).toFixed(2)

        : 0;

const expectancy =
(
    (
        Number(winRate) / 100
    ) *
    Number(avgWin)
)
-
(
    (
        1 -
        Number(winRate) / 100
    ) *
    Number(avgLoss)
);

const bestTrade =
    trades.length > 0

        ? Math.max(
            ...trades.map(
                t => t.pnl
            )
        )

        : 0;

const worstTrade =
    trades.length > 0

        ? Math.min(
            ...trades.map(
                t => t.pnl
            )
        )

        : 0;

const netProfit =
    totalProfit -
    totalLoss;

console.log("");

console.log(
"===================================="
);

console.log(
"PERFORMANCE REPORT"
);

console.log(
"===================================="
);

console.log("");

console.log(
`Trades       : ${totalTrades}`
);

console.log(
`Wins         : ${wins.length}`
);

console.log(
`Losses       : ${losses.length}`
);

console.log("");

console.log(
`Win Rate     : ${winRate}%`
);

console.log(
`ProfitFactor : ${profitFactor}`
);

console.log(
`Expectancy   : ${expectancy.toFixed(2)}`
);

console.log("");

console.log(
`Net Profit   : ${netProfit.toFixed(2)}`
);

console.log(
`Best Trade   : ${bestTrade}`
);

console.log(
`Worst Trade  : ${worstTrade}`
);

console.log("");