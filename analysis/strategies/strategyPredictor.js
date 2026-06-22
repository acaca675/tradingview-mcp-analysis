export function predictStrategy(

    regime

) {

    switch (
        regime
    ) {

        case "TRENDING":

            return "EMA_TREND";

        case "VOLATILE":

            return "BREAKOUT";

        case "RANGING":

            return "MEAN_REVERSION";

        default:

            return "NO_TRADE";
    }
}