import fs from "fs";

import {
    walkForwardValidate
}
from "./walkForwardValidator.js";

const trades =
JSON.parse(

    fs.readFileSync(

        "./trade_memory_v2.json",

        "utf8"
    )
);

console.log(

    walkForwardValidate(
        trades
    )
);