export function reviewTrade({

    symbol,

    pnl,

    confidence,

    rr,

    trend,

    context

}) {

    const notes = [];

    if (

        confidence < 60

    ) {

        notes.push(
            "Low confidence entry"
        );
    }

    if (

        rr < 2

    ) {

        notes.push(
            "Risk reward too small"
        );
    }

    if (

        context ===
        "BEARISH_AT_RESISTANCE"

        &&

        pnl < 0

    ) {

        notes.push(
            "Trade taken against context"
        );
    }

    if (

        trend ===
        "BULLISH"

        &&

        pnl > 0

    ) {

        notes.push(
            "Trade aligned with trend"
        );
    }

    return {

        symbol,

        result:

            pnl > 0
                ? "WIN"
                : "LOSS",

        pnl,

        confidence,

        rr,

        notes
    };
}