import fs from "fs";

import {
    analyzeMarket
}
from "./marketAnalyzerV20Ready.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V19.5"
);

console.log(
"===================================="
);

console.log("");

const symbols = [

    "BTCUSD",

    "ETHUSD",

    "ADAUSD"
];

const reports = [];

for (
    const symbol
    of symbols
) {

    const file =
        `./${symbol}.json`;

    if (
        !fs.existsSync(
            file
        )
    ) {

        continue;
    }

    const data =
        JSON.parse(

            fs.readFileSync(
                file,
                "utf8"
            )
        );

    const report =
        analyzeMarket({

            symbol,

            bars:
                data.bars
        });

    reports.push(
        report
    );
}

console.table(

    reports.map(
        r => ({

            symbol:
                r.symbol,

            trend:
                r.trend,

            momentum:
                r.momentum,

            volume:
                r.volume,

            confidence:
                r.confidence,

            rr:
                r.rr
        })
    )
);

console.log("");

console.log(
"FULL REPORT"
);

console.dir(
    reports,
    {
        depth: null
    }
);

console.log("");