import fs from "fs";

const symbols = [

    "BTCUSD",

    "ETHUSD",

    "SOLUSD",

    "ADAUSD"
];

console.log("");

console.log(
"===================================="
);

console.log(
"MULTI SYMBOL TEST"
);

console.log(
"===================================="
);

console.log("");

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

        console.log(
            `${symbol} : NO DATA`
        );

        continue;
    }

    const raw =
        fs.readFileSync(
            file,
            "utf8"
        );

    const data =
        JSON.parse(
            raw
        );

    console.log(
        `${symbol} : ${data.bars.length} bars`
    );
}

console.log("");