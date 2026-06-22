import fs from "fs";

import {
    detectRegime
}
from "./regimeEngine.js";

const symbols = [

    "BTCUSD",
    "ETHUSD",
    "ADAUSD"
];

const setups = [];

for (
    const symbol
    of symbols
) {

    const raw =
        fs.readFileSync(
            `./${symbol}.json`,
            "utf8"
        );

    const data =
        JSON.parse(raw);

    const closes =
        data.bars.map(
            b => b.close
        );

    const regime =
        detectRegime(
            closes
        );

    let score = 50;

    if (
        regime.regime ===
        "TRENDING"
    ) {

        score += 30;
    }

    score +=
        regime.confidence /
        5;

    setups.push({

        symbol,

        regime:
            regime.regime,

        confidence:
            regime.confidence,

        score:
            Number(
                score.toFixed(2)
            )
    });
}

setups.sort(

    (a, b) =>
        b.score -
        a.score
);

console.log("");
console.log(
"======================"
);
console.log(
"MASTER SCANNER V3"
);
console.log(
"======================"
);
console.log("");

console.table(
    setups
);