export function calculateATR(
    bars,
    period = 14
) {

    const trs = [];

    for (
        let i = 1;
        i < bars.length;
        i++
    ) {

        const high =
            bars[i].high;

        const low =
            bars[i].low;

        const prevClose =
            bars[i - 1].close;

        const tr = Math.max(

            high - low,

            Math.abs(
                high -
                prevClose
            ),

            Math.abs(
                low -
                prevClose
            )
        );

        trs.push(tr);
    }

    const recent =
        trs.slice(-period);

    return (
        recent.reduce(
            (a,b)=>a+b,
            0
        ) /
        recent.length
    );
}

export function calculateATRRisk(
    bars
) {

    const atr =
        calculateATR(
            bars
        );

    return {

        atr,

        risk:
            atr * 1.5,

        reward:
            atr * 3,

        rr: 2
    };
}

export function buildATRTrade({

    bars,

    direction
}) {

    const atr =
        calculateATR(
            bars
        );

    const entry =
        bars[
            bars.length - 1
        ].close;

    let stopLoss;
    let takeProfit;

    if (
        direction === "BUY"
    ) {

        stopLoss =
            entry -
            atr * 1.5;

        takeProfit =
            entry +
            atr * 3;
    }

    else {

        stopLoss =
            entry +
            atr * 1.5;

        takeProfit =
            entry -
            atr * 3;
    }

    return {

        entry,

        stopLoss,

        takeProfit,

        atr,

        rr: 2
    };
}