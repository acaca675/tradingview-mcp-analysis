import fs from "fs";
import { calculateMetrics } from "./performanceMetrics.js";

export function compareStrategies() {

    const trades = JSON.parse(
        fs.readFileSync(
            "./trade_memory_v2.json",
            "utf8"
        )
    );

    const strategies = {};

    for (const trade of trades) {

        if (!strategies[trade.strategy]) {

            strategies[
                trade.strategy
            ] = [];
        }

        strategies[
            trade.strategy
        ].push(trade);
    }

    const results = [];

    for (
        const strategy
        in strategies
    ) {

        const metrics =
            calculateMetrics(
                strategies[
                    strategy
                ]
            );

        results.push({

            strategy,

            ...metrics
        });
    }

    results.sort(

        (a,b)=>

            b.profitFactor -
            a.profitFactor
    );

    return results;
}