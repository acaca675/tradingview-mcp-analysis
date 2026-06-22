import { loadTrades }
from "./tradeDatabaseV2.js";

const trades =
    loadTrades();

const buckets = {

    "0-50": [],

    "51-70": [],

    "71-85": [],

    "86-100": []
};

for (
    const trade
    of trades
) {

    const c =
        trade.confidence || 0;

    if (c <= 50)
        buckets["0-50"].push(trade);

    else if (c <= 70)
        buckets["51-70"].push(trade);

    else if (c <= 85)
        buckets["71-85"].push(trade);

    else
        buckets["86-100"].push(trade);
}

const report = [];

for (
    const [
        range,
        list
    ]
    of Object.entries(
        buckets
    )
) {

    const wins =
        list.filter(
            x => x.pnl > 0
        ).length;

    const pnl =
        list.reduce(

            (a,b) =>
                a + b.pnl,

            0
        );

    report.push({

        range,

        trades:
            list.length,

        winRate:
            list.length

            ?

            Number(

                (
                    wins /
                    list.length
                ) * 100

            .toFixed(2)
            )

            : 0,

        pnl:
            Number(
                pnl.toFixed(2)
            )
    });
}

console.table(
    report
);