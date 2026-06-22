import fs from "fs";

const MEMORY_FILE =
    "./trade_memory.json";

function saveTrades(
    trades
) {

    fs.writeFileSync(

        MEMORY_FILE,

        JSON.stringify(

            trades,

            null,

            2
        )
    );
}

function loadMarket(
    file
) {

    const raw =
        fs.readFileSync(
            file,
            "utf8"
        );

    const data =
        JSON.parse(raw);

    return data.bars;
}

const markets = [

    "BTCUSD.json",

    "ETHUSD.json",

    "ADAUSD.json"
];

const trades = [];

for (
    const market
    of markets
) {

    if (
        !fs.existsSync(
            market
        )
    ) {

        continue;
    }

    const bars =
        loadMarket(
            market
        );

    for (

        let i = 20;

        i < bars.length - 5;

        i++

    ) {

        const entryBar =
            bars[i];

        const futureBar =
            bars[i + 5];

        const entry =
            entryBar.close;

        const exit =
            futureBar.close;

        const pnl =

            (
                (
                    exit -
                    entry
                )

                /

                entry

            ) * 100;

        let regime =
            "RANGING";

        if (
            pnl > 3
        ) {

            regime =
                "TRENDING";
        }

        else if (
            pnl < -3
        ) {

            regime =
                "VOLATILE";
        }

        let strategy =
            "MEAN_REVERSION";

        if (
            regime ===
            "TRENDING"
        ) {

            strategy =
                "EMA_TREND";
        }

        if (
            regime ===
            "VOLATILE"
        ) {

            strategy =
                "BREAKOUT";
        }

        trades.push({

            symbol:
                market.replace(
                    ".json",
                    ""
                ),

            entry,

            exit,

            pnl:
                Number(
                    pnl.toFixed(
                        2
                    )
                ),

            regime,

            strategy,

            success:
                pnl > 0
        });
    }
}

saveTrades(
    trades
);

console.log("");

console.log(
"================================="
);

console.log(
"TRADE SIMULATOR"
);

console.log(
"================================="
);

console.log("");

console.log(
"Trades Generated:"
);

console.log(
    trades.length
);

console.log("");

console.log(
"Saved To:"
);

console.log(
    MEMORY_FILE
);

console.log("");