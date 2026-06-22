export function createPosition({

    symbol,

    direction,

    entry,

    stopLoss,

    takeProfit,

    size

}) {

    return {

        id:
            Date.now(),

        symbol,

        direction,

        entry,

        stopLoss,

        takeProfit,

        size,

        status:
            "OPEN",

        openTime:
            new Date()
            .toISOString()
    };
}

export function updatePosition({

    position,

    currentPrice

}) {

    let pnl = 0;

    if (

        position.direction ===
        "BUY"

    ) {

        pnl =

            (
                (
                    currentPrice -
                    position.entry
                )

                /

                position.entry

            ) * 100;
    }

    else {

        pnl =

            (
                (
                    position.entry -
                    currentPrice
                )

                /

                position.entry

            ) * 100;
    }

    return {

        ...position,

        currentPrice,

        pnl:
            Number(
                pnl.toFixed(2)
            )
    };
}