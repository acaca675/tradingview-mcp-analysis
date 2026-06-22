import { loadTrades }
from "./tradeDatabaseV2.js";

export function edgeMonitor() {

    const trades =
        loadTrades();

    const recent =
        trades.slice(-50);

    const wins =
        recent.filter(
            x => x.pnl > 0
        ).length;

    const edge =
        recent.length

        ?

        (
            wins /
            recent.length
        ) * 100

        : 0;

    return {

        trades:
            recent.length,

        edge:
            Number(
                edge.toFixed(2)
            ),

        status:

            edge > 55

            ? "HEALTHY"

            : edge > 40

            ? "WARNING"

            : "EDGE_LOST"
    };
}