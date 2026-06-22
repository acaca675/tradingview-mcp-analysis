import fs from "fs";

import {

    getAllMarkets

}
from "./universeManager.js";

const symbols =
    getAllMarkets();

const available = [];

const missing = [];

for (

    const symbol
    of symbols

) {

    const file =
        `./${symbol}.json`;

    if (

        fs.existsSync(
            file
        )

    ) {

        available.push(
            symbol
        );
    }

    else {

        missing.push(
            symbol
        );
    }
}

console.log("");

console.log(
"===================================="
);

console.log(
"MARKET UNIVERSE SCANNER"
);

console.log(
"===================================="
);

console.log("");

console.log(
"AVAILABLE DATA"
);

console.table(
    available
);

console.log("");

console.log(
"MISSING DATA"
);

console.table(
    missing
);

console.log("");