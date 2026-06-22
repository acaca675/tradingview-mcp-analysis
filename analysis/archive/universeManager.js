export const UNIVERSE = {

    crypto: [

        "BTCUSD",

        "ETHUSD",

        "ADAUSD",

        "SOLUSD",

        "XRPUSD",

        "DOGEUSD"
    ],

    forex: [

        "EURUSD",

        "GBPUSD",

        "USDJPY"
    ],

    indices: [

        "SPX500",

        "NAS100"
    ],

    metals: [

        "XAUUSD",

        "XAGUSD"
    ]
};

export function getAllMarkets() {

    return [

        ...UNIVERSE.crypto,

        ...UNIVERSE.forex,

        ...UNIVERSE.indices,

        ...UNIVERSE.metals
    ];
}

export function getMarketsByCategory(
    category
) {

    return UNIVERSE[
        category
    ] || [];
}