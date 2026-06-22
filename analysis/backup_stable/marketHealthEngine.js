export function analyzeMarketHealth(

    assets

) {

    const bullish =

        assets.filter(

            x =>

                x.trend ===
                "BULLISH"

        ).length;

    const bearish =

        assets.filter(

            x =>

                x.trend ===
                "BEARISH"

        ).length;

    const avgConfidence =

        assets.reduce(

            (s,a)=>

                s +
                a.confidence,

            0
        )

        /

        assets.length;

    let overall =
        "NEUTRAL";

    if (

        bullish >
        bearish

        &&

        avgConfidence >
        70

    ) {

        overall =
            "HEALTHY";
    }

    if (

        bearish >
        bullish

    ) {

        overall =
            "RISK_OFF";
    }

    return {

        bullish,

        bearish,

        avgConfidence:
            Number(
                avgConfidence
                .toFixed(2)
            ),

        overall
    };
}