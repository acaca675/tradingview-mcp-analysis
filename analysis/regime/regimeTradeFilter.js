export function regimeTradeFilter({

    regime,

    signal

}) {

    if (
        regime === "TRENDING" &&
        signal === "BUY"
    ) {

        return {
            allowed: true,
            reason: "Trend Following Market"
        };
    }

    if (
        regime === "RANGING" &&
        signal === "MEAN_REVERSION"
    ) {

        return {
            allowed: true,
            reason: "Range Market"
        };
    }

    if (
        regime === "VOLATILE"
    ) {

        return {
            allowed: false,
            reason: "High Volatility"
        };
    }

    return {

        allowed: false,

        reason:
            "Regime Mismatch"
    };
}