import {
    loadTrades
}
from "./tradeDatabase.js";

export function monitorEdge(
    sampleSize = 50
) {

    const trades =
        loadTrades();

    const recent =
        trades.slice(
            -sampleSize
        );

    if (
        recent.length === 0
    ) {

        return {

            edge: 0,

            status:
                "NO_DATA"
        };
    }

    const wins =
        recent.filter(
            t => t.pnl > 0
        ).length;

    const edge =
        (
            wins /
            recent.length
        ) * 100;

    let status =
        "HEALTHY";

    if (
        edge < 55
    ) {

        status =
            "WARNING";
    }

    if (
        edge < 45
    ) {

        status =
            "EDGE_LOST";
    }

    return {

        trades:
            recent.length,

        edge:
            Number(
                edge.toFixed(2)
            ),

        status
    };
}