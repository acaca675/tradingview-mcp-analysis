export function manageTrades(
    trades
) {

    const actions = [];

    for (
        const trade
        of trades
    ) {

        let action =
            "HOLD";

        if (
            trade.pnlPercent >= 5
        ) {

            action =
                "TAKE_PROFIT";
        }

        if (
            trade.pnlPercent <= -2
        ) {

            action =
                "STOP_LOSS";
        }

        actions.push({

            symbol:
                trade.symbol,

            pnlPercent:
                trade.pnlPercent,

            action
        });
    }

    return actions;
}