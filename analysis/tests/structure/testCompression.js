import fs from "fs";

import {
    analyzeCompression
}
from "./structureCompressionEngine.js";

const data =
    JSON.parse(

        fs.readFileSync(
            "./BTCUSD.json",
            "utf8"
        )
    );

const result =

    analyzeCompression(
        data.bars
    );

console.log("");

console.log(
"COMPRESSION ANALYSIS"
);

console.log("");

console.log(
    result
);

console.log("");