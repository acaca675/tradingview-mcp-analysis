export function predictRegime(

    volatility,

    trendStrength

) {

    if (

        trendStrength > 70

    ) {

        return "TRENDING";
    }

    if (

        volatility > 60

    ) {

        return "VOLATILE";
    }

    return "RANGING";
}