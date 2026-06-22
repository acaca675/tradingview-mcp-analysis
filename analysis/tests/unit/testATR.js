import fs from "fs";

import {
    calculateATR
}
from "./engines/atrRiskEngine.js";

const assets = [

    "BTCUSD",
    "ETHUSD",
    "ADAUSD"
];

console.log("\nATR VALIDATION\n");

for (const symbol of assets) {

    const raw =
        fs.readFileSync(
            `./data/${symbol}.json`,
            "utf8"
        );

    const data =
        JSON.parse(raw);

    const atr =
        calculateATR(
            data.bars
        );

    console.log(
        symbol,
        "ATR =",
        atr.toFixed(6)
    );
}