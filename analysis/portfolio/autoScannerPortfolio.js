const markets = [

    {
        symbol:
            "BTCUSD",

        score:
            210
    },

    {
        symbol:
            "ETHUSD",

        score:
            170
    },

    {
        symbol:
            "SOLUSD",

        score:
            250
    },

    {
        symbol:
            "ADAUSD",

        score:
            130
    }
];

markets.sort(
    (
        a,
        b
    ) =>
        b.score -
        a.score
);

console.log("");

console.log(
"===================================="
);

console.log(
"TOP SETUPS"
);

console.log(
"===================================="
);

console.log("");

console.table(
    markets
);