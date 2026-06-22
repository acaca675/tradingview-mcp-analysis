import fs from "fs";

const trades = JSON.parse(
    fs.readFileSync(
        "./data/trade_memory_v2.json",
        "utf8"
    )
);

const recent =
    trades.slice(-50);

const wins =
    recent.filter(
        t => t.pnl > 0
    ).length;

const winRate =
    wins /
    recent.length *
    100;

let health =
    "CRITICAL";

if (
    winRate >= 60
) {

    health =
        "EXCELLENT";
}

else if (
    winRate >= 50
) {

    health =
        "GOOD";
}

else if (
    winRate >= 40
) {

    health =
        "WARNING";
}

console.log("");

console.log(
"===================================="
);

console.log(
"STRATEGY HEALTH MONITOR"
);

console.log(
"===================================="
);

console.table([{

    recentTrades:
        recent.length,

    winRate:
        winRate.toFixed(2),

    health
}]);