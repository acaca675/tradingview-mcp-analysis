import fs from "fs";

import {
    analyzeMarketStructure
}
from "./marketStructureV2.js";

import {
    analyzeVolume
}
from "./engines/volumeEngine.js";

import {
    buildATRTrade
}
from "./engines/atrRiskEngine.js";

import {
    calculateConfidence
}
from "./confidenceEngineV3.js";

import {
    validateSignal
}
from "./signalValidator.js";

function loadMarket(symbol) {

    const raw =
        fs.readFileSync(

            `./${symbol}.json`,

            "utf8"
        );

    return JSON.parse(
        raw
    );
}

function trendStrength(bars) {

    const closes =
        bars.map(
            x => x.close
        );

    const current =
        closes[
            closes.length - 1
        ];

    const sma20 =

        closes
        .slice(-20)
        .reduce(
            (a,b)=>a+b,
            0
        ) / 20;

    const distance =

        Math.abs(
            current -
            sma20
        ) /
        sma20;

    return Math.min(

        100,

        Number(
            (
                distance *
                1000
            ).toFixed(0)
        )
    );
}

function buildReport(
    symbol
) {

    const data =
        loadMarket(
            symbol
        );

    const bars =
        data.bars;

    const structure =
        analyzeMarketStructure(
            bars
        );

    const volume =
        analyzeVolume(
            bars
        );

    const strength =
        trendStrength(
            bars
        );

    const confidence =
        calculateConfidence({

            structure,

            volume,

            trendStrength:
                strength,

            alignment:
                true
        });

    const direction =

        structure.trend ===
        "BEARISH"

            ? "SELL"

            : "BUY";

    const trade =
        buildATRTrade({

            bars,

            direction
        });

    const signal =
        validateSignal({

            structure,

            volume,

            confidence,

            rr:
                trade.rr
        });

    const currentPrice =
        bars[
            bars.length - 1
        ].close;

    return {

        symbol,

        price:
            currentPrice,

        trend:
            structure.trend,

        structure:
            structure.structure,

        volume:
            volume.state,

        trendStrength:
            strength,

        confidence,

        atr:
            Number(
                trade.atr.toFixed(
                    4
                )
            ),

        entry:
            Number(
                trade.entry.toFixed(
                    4
                )
            ),

        stopLoss:
            Number(
                trade.stopLoss.toFixed(
                    4
                )
            ),

        takeProfit:
            Number(
                trade.takeProfit.toFixed(
                    4
                )
            ),

        rr:
            trade.rr,

        decision:
            signal.decision,

        reason:
            signal.reason
    };
}

const symbols = [

    "BTCUSD",

    "ETHUSD",

    "ADAUSD"
];

const reports =
    symbols.map(
        buildReport
    );

console.log("");

console.log(
"===================================="
);

console.log(
"MARKET REPORT V2"
);

console.log(
"===================================="
);

console.log("");

console.table(
    reports
);

console.log("");