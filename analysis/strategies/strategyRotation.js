export function rotateStrategy(

    regime

) {

    switch (
        regime
    ) {

        case "TRENDING":

            return
                "EMA_TREND";

        case "RANGING":

            return
                "MEAN_REVERSION";

        case "VOLATILE":

            return
                "BREAKOUT";

        default:

            return
                "NO_TRADE";
    }
}