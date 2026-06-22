export function detectRegimeV3({

    structure,

    trendStrength,

    momentum,

    volatility

}) {

    if (

        structure.trend ===
        "BULLISH"

        &&

        trendStrength >= 60

        &&

        (
            momentum.state ===
            "BULLISH"

            ||

            momentum.state ===
            "STRONG_BULLISH"
        )

    ) {

        return {

            regime:
                "TRENDING_BULLISH",

            score: 90
        };
    }

    if (

        structure.trend ===
        "BEARISH"

        &&

        trendStrength >= 60

        &&

        (
            momentum.state ===
            "BEARISH"

            ||

            momentum.state ===
            "STRONG_BEARISH"
        )

    ) {

        return {

            regime:
                "TRENDING_BEARISH",

            score: 90
        };
    }

    if (

        volatility.state ===
        "HIGH"

        ||

        volatility.state ===
        "EXTREME"

    ) {

        return {

            regime:
                "VOLATILE",

            score: 70
        };
    }

    return {

        regime:
            "RANGING",

        score: 50
    };
}