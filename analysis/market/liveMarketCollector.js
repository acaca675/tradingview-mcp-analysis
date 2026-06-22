import {
    loadLiveData
}
from "./liveDataPipeline.js";

export function collectMarkets(
    symbols
) {

    const results = [];

    for (
        const symbol
        of symbols
    ) {

        const bars =
            loadLiveData(
                symbol
            );

        if (!bars) {
            continue;
        }

        const last =
            bars[
                bars.length - 1
            ];

        results.push({

            symbol,

            price:
                last.close,

            volume:
                last.volume,

            bars:
                bars.length
        });
    }

    return results;
}