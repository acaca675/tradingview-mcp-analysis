import fs from "fs";

const journal = JSON.parse(
    fs.readFileSync(
        "./data/trade_journal.json",
        "utf8"
    )
);

const winners =
    journal.filter(
        t => t.pnl > 0
    );

const losers =
    journal.filter(
        t => t.pnl <= 0
    );

const bestTrade =
    [...journal]
    .sort(
        (a,b)=>
            b.pnl-a.pnl
    )[0];

const worstTrade =
    [...journal]
    .sort(
        (a,b)=>
            a.pnl-b.pnl
    )[0];

console.log("");

console.log(
"===================================="
);

console.log(
"JOURNAL ANALYZER"
);

console.log(
"===================================="
);

console.table([{

    totalTrades:
        journal.length,

    winners:
        winners.length,

    losers:
        losers.length
}]);

console.log("");

console.log(
"BEST TRADE"
);

console.table(
    [bestTrade]
);

console.log("");

console.log(
"WORST TRADE"
);

console.table(
    [worstTrade]
);