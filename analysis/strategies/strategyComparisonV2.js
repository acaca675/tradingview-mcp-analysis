import fs from "fs";

function calculateMetrics(trades) {

    const wins =
        trades.filter(
            t => t.pnl > 0
        );

    const losses =
        trades.filter(
            t => t.pnl <= 0
        );

    const grossProfit =
        wins.reduce(
            (sum, t) =>
                sum + t.pnl,
            0
        );

    const grossLoss =
        Math.abs(

            losses.reduce(
                (sum, t) =>
                    sum + t.pnl,
                0
            )
        );

    const winRate =

        trades.length

        ?

        (
            wins.length /
            trades.length
        ) * 100

        :

        0;

    const profitFactor =

        grossLoss === 0

        ?

        999

        :

        grossProfit /
        grossLoss;

    const avgWin =

        wins.length

        ?

        grossProfit /
        wins.length

        :

        0;

    const avgLoss =

        losses.length

        ?

        grossLoss /
        losses.length

        :

        0;

    const expectancy =

        (
            winRate / 100
        ) * avgWin

        -

        (
            (
                100 -
                winRate
            ) / 100
        ) * avgLoss;

    return {

        trades:
            trades.length,

        winRate:
            Number(
                winRate.toFixed(2)
            ),

        profitFactor:
            Number(
                profitFactor.toFixed(2)
            ),

        avgWin:
            Number(
                avgWin.toFixed(2)
            ),

        avgLoss:
            Number(
                avgLoss.toFixed(2)
            ),

        expectancy:
            Number(
                expectancy.toFixed(2)
            )
    };
}

export function compareStrategies() {

    const raw =
        fs.readFileSync(

            "./trade_memory_v2.json",

            "utf8"
        );

    const trades =
        JSON.parse(raw);

    const grouped = {};

    for (
        const trade
        of trades
    ) {

        if (
            !grouped[
                trade.strategy
            ]
        ) {

            grouped[
                trade.strategy
            ] = [];
        }

        grouped[
            trade.strategy
        ].push(
            trade
        );
    }

    const results = [];

    for (
        const strategy
        in grouped
    ) {

        const metrics =
            calculateMetrics(

                grouped[
                    strategy
                ]
            );

        const score =

            metrics.winRate *

            0.4 +

            metrics.profitFactor *

            30 +

            metrics.expectancy *

            20;

        results.push({

            strategy,

            ...metrics,

            score:
                Number(
                    score.toFixed(
                        2
                    )
                )
        });
    }

    results.sort(

        (a, b) =>

            b.score -
            a.score
    );

    return results;
}