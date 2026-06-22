import fs from "fs";

const FILE =
    "./data/paper_trades.json";

export function closeTrade({

    tradeId,
    exitPrice,
    reason

}) {

    const trades =
        JSON.parse(
            fs.readFileSync(
                FILE,
                "utf8"
            )
        );

    const updated =
        trades.map(trade => {

            if (
                trade.id !== tradeId
            ) {
                return trade;
            }

            const pnl =

                trade.direction === "BUY"

                    ?

                    (
                        (
                            exitPrice -
                            trade.entry
                        )
                        /
                        trade.entry
                    ) * 100

                    :

                    (
                        (
                            trade.entry -
                            exitPrice
                        )
                        /
                        trade.entry
                    ) * 100;

            return {

                ...trade,

                status:
                    "CLOSED",

                exitPrice,

                pnl:
                    Number(
                        pnl.toFixed(2)
                    ),

                closeReason:
                    reason,

                closeTime:
                    new Date()
                        .toISOString()
            };
        });

    fs.writeFileSync(
        FILE,
        JSON.stringify(
            updated,
            null,
            2
        )
    );
}