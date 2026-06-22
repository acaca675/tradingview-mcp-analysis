export function regimeFilter(
    regime
) {

    const result = {

        allowTrade: false,

        strategy: "NONE",

        reason: ""
    };

    if (
        regime === "TRENDING"
    ) {

        result.allowTrade = true;

        result.strategy =
            "EMA_TREND";

        result.reason =
            "Trending market";
    }

    else if (
        regime === "RANGING"
    ) {

        result.allowTrade = false;

        result.reason =
            "Range market";
    }

    else if (
        regime === "VOLATILE"
    ) {

        result.allowTrade = false;

        result.reason =
            "High volatility";
    }

    return result;
}