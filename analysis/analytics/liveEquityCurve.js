import fs from "fs";

export function buildEquityCurve(

    initialCapital = 10000

) {

    if (

        !fs.existsSync(
            "./trade_journal.json"
        )

    ) {

        return [

            initialCapital
        ];
    }

    const trades =
        JSON.parse(

            fs.readFileSync(

                "./trade_journal.json",

                "utf8"
            )
        );

    const curve = [

        initialCapital
    ];

    let equity =
        initialCapital;

    for (

        const trade
        of trades

    ) {

        equity +=
            trade.pnl;

        curve.push(

            Number(
                equity.toFixed(2)
            )
        );
    }

    return curve;
}