import fs from "fs";

import {
    detectSupportResistance
}
from "./supportResistanceEngine.js";

const data =
JSON.parse(

    fs.readFileSync(
        "./BTCUSD.json",
        "utf8"
    )
);

console.log(

    detectSupportResistance(
        data.bars
    )
);