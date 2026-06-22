import fs from "fs";

console.log("\n====================================");
console.log("DASHBOARD VALIDATOR");
console.log("====================================\n");

const FILES = [

    "./data/trade_memory.json",
    "./data/trade_memory_v2.json",
    "./trade_memory.json",
    "./trade_memory_v2.json"

];

let trades = [];

for (const file of FILES) {

    try {

        if (fs.existsSync(file)) {

            trades =
                JSON.parse(
                    fs.readFileSync(
                        file,
                        "utf8"
                    )
                );

            console.log(
                `Loaded: ${file}`
            );

            break;
        }

    } catch (err) {

        console.log(
            `Error loading ${file}`
        );
    }
}

if (
    trades.length === 0
) {

    console.log(
        "No trade history found."
    );

    process.exit(0);
}

const closedTrades =
    trades.length;

const wins =
    trades.filter(
        t =>
            t.success === true
    ).length;

const losses =
    trades.filter(
        t =>
            t.success === false
    ).length;

const winRate =

    closedTrades > 0

        ?

        (
            wins /
            closedTrades
        ) * 100

        : 0;

const totalPnL =
    trades.reduce(

        (
            sum,
            trade
        ) =>

            sum +
            (
                Number(
                    trade.pnl
                ) || 0
            ),

        0
    );

const avgPnL =

    closedTrades > 0

        ?

        totalPnL /
        closedTrades

        : 0;

const bestTrade =
    Math.max(
        ...trades.map(
            t =>
                Number(
                    t.pnl
                ) || 0
        )
    );

const worstTrade =
    Math.min(
        ...trades.map(
            t =>
                Number(
                    t.pnl
                ) || 0
        )
    );

console.table([{

    closedTrades,

    wins,

    losses,

    winRate:
        Number(
            winRate.toFixed(2)
        ),

    totalPnL:
        Number(
            totalPnL.toFixed(2)
        ),

    avgPnL:
        Number(
            avgPnL.toFixed(2)
        ),

    bestTrade:
        Number(
            bestTrade.toFixed(2)
        ),

    worstTrade:
        Number(
            worstTrade.toFixed(2)
        )
}]);

console.log("\nLATEST 10 TRADES\n");

console.table(

    trades
        .slice(-10)
        .reverse()
);

console.log("\nVALIDATION\n");

if (

    wins + losses ===
    closedTrades

) {

    console.log(
        "PASS: Wins + Losses = Closed Trades"
    );

} else {

    console.log(
        "FAIL: Trade Count Mismatch"
    );
}

if (

    Number.isFinite(
        totalPnL
    )

) {

    console.log(
        "PASS: PnL Calculation"
    );

} else {

    console.log(
        "FAIL: PnL Calculation"
    );
}

console.log("\n====================================\n");