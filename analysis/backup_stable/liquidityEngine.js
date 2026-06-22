export function analyzeLiquidity({

    currentPrice,

    support,

    resistance

}) {

    const resistanceBreak =

        currentPrice >
        resistance;

    const supportBreak =

        currentPrice <
        support;

    if (
        resistanceBreak
    ) {

        return {

            state:
                "BUY_SIDE_LIQUIDITY",

            score: 90
        };
    }

    if (
        supportBreak
    ) {

        return {

            state:
                "SELL_SIDE_LIQUIDITY",

            score: 90
        };
    }

    return {

        state:
            "INSIDE_RANGE",

        score: 50
    };
}