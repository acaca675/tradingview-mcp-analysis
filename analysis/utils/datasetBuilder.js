import fs from "fs";

export function buildDataset() {

    if (
        !fs.existsSync(
            "./trade_memory.json"
        )
    ) {

        return [];
    }

    const trades =
        JSON.parse(

            fs.readFileSync(
                "./trade_memory.json",
                "utf8"
            )
        );

    return trades.map(
        trade => ({

            pnl:
                trade.pnl,

            regime:
                trade.regime,

            strategy:
                trade.strategy,

            success:
                trade.pnl > 0
                    ? 1
                    : 0
        })
    );
}