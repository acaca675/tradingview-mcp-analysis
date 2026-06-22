import {
    collectMarkets
}
from "./liveMarketCollector.js";

import {
    loadLiveData
}
from "./liveDataPipeline.js";

import {
    generateSignal
}
from "./liveSignalEngine.js";

import {
    monitorPortfolio
}
from "./livePortfolioMonitor.js";

const symbols = [

    "BTCUSD",

    "ETHUSD",

    "ADAUSD"
];

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V19"
);

console.log(
"===================================="
);

console.log("");

const markets =
    collectMarkets(
        symbols
    );

console.log(
"LIVE MARKETS"
);

console.table(
    markets
);

const signals = [];

for (
    const market
    of markets
) {

    const bars =
        loadLiveData(
            market.symbol
        );

    const signal =
        generateSignal(
            bars
        );

    signals.push({

        symbol:
            market.symbol,

        price:
            market.price,

        signal:
            signal.signal,

        confidence:
            signal.confidence
    });
}

console.log("");

console.log(
"LIVE SIGNALS"
);

console.table(
    signals
);

const mockPortfolio =

    signals.map(
        s => ({

            symbol:
                s.symbol,

            pnl:

                Number(

                    (
                        Math.random() * 10
                        - 5
                    ).toFixed(
                        2
                    )
                )
        })
    );

console.log("");

console.log(
"PORTFOLIO STATUS"
);

console.log(

    monitorPortfolio(
        mockPortfolio
    )
);

console.log("");