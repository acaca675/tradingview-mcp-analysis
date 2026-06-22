export function buildMarketReport({

    symbol,

    price,

    structure,

    volume,

    confidence,

    trade,

    signal

}) {

    return {

        symbol,

        currentPrice:

            Number(
                price.toFixed(4)
            ),

        trend:
            structure.trend,

        structure:
            structure.structure,

        trendScore:
            structure.score,

        volume:
            volume.state,

        volumeScore:
            volume.score,

        confidence,

        entry:
            Number(
                trade.entry.toFixed(
                    4
                )
            ),

        stopLoss:
            Number(
                trade.stopLoss.toFixed(
                    4
                )
            ),

        takeProfit:
            Number(
                trade.takeProfit.toFixed(
                    4
                )
            ),

        atr:
            Number(
                trade.atr.toFixed(
                    4
                )
            ),

        rr:
            trade.rr,

        decision:
            signal.decision,

        reason:
            signal.reason
    };
}