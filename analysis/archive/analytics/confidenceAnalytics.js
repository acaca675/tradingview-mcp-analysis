import {
    loadTrades
}
from "./tradeDatabase.js";

export function confidenceAnalytics() {

    const trades =
        loadTrades();

    const buckets = {

        HIGH: [],

        MEDIUM: [],

        LOW: []
    };

    for (
        const t
        of trades
    ) {

        if (
            t.confidence >= 80
        ) {

            buckets.HIGH.push(t);
        }

        else if (
            t.confidence >= 60
        ) {

            buckets.MEDIUM.push(t);
        }

        else {

            buckets.LOW.push(t);
        }
    }

    return Object
        .entries(buckets)
        .map(
            ([level,list]) => ({

                level,

                trades:
                    list.length,

                winRate:
                    list.length
                    ?
                    Number(
                        (
                            list.filter(
                                x =>
                                x.pnl > 0
                            ).length
                            /
                            list.length
                            *
                            100
                        ).toFixed(2)
                    )
                    :
                    0,

                totalPnL:
                    Number(
                        list.reduce(
                            (a,b)=>
                            a+b.pnl,
                            0
                        ).toFixed(2)
                    )
            })
        );
}