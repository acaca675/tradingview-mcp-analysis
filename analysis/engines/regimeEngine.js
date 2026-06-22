export function detectRegime({
    structure = {},
    momentum = {},
    volatility = {}
} = {}) {

    const trend =
        structure.trend ??
        "RANGING";

    const momentumState =
        momentum.state ??
        "NEUTRAL";

    const volatilityState =
        volatility.state ??
        "NORMAL";

    if (
        trend === "BULLISH"
        &&
        (
            momentumState === "BULLISH"
            ||
            momentumState === "STRONG_BULLISH"
        )
    ) {

        if (
            volatilityState === "HIGH"
            ||
            volatilityState === "EXTREME"
        ) {

            return {
                regime:
                    "VOLATILE_BULLISH",
                confidence: 90
            };
        }

        return {
            regime:
                "TRENDING_BULLISH",
            confidence: 85
        };
    }

    if (
        trend === "BEARISH"
        &&
        (
            momentumState === "BEARISH"
            ||
            momentumState === "STRONG_BEARISH"
        )
    ) {

        if (
            volatilityState === "HIGH"
            ||
            volatilityState === "EXTREME"
        ) {

            return {
                regime:
                    "VOLATILE_BEARISH",
                confidence: 90
            };
        }

        return {
            regime:
                "TRENDING_BEARISH",
            confidence: 85
        };
    }

    if (
        volatilityState === "LOW"
    ) {

        return {
            regime:
                "COMPRESSION",
                confidence: 70
        };
    }

    return {
        regime:
            "RANGING",
        confidence: 60
    };
}

export const detectRegimeV4 =
    detectRegime;