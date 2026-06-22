export function
generateEquityCurve(

    trades,

    initialCapital
) {

    let equity =
        initialCapital;

    const curve = [];

    for (
        const trade
        of trades
    ) {

        equity +=
            trade.pnl;

        curve.push({

            trade:
                trade.id,

            equity
        });
    }

    return curve;
}