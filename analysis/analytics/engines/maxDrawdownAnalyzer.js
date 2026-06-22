export function calculateMaxDrawdown(

    equityCurve

) {

    let peak =
        equityCurve[0];

    let maxDrawdown =
        0;

    for (

        const equity
        of equityCurve

    ) {

        if (

            equity > peak

        ) {

            peak =
                equity;
        }

        const drawdown =

            (
                (
                    peak -
                    equity
                )

                /

                peak

            ) * 100;

        if (

            drawdown >

            maxDrawdown

        ) {

            maxDrawdown =
                drawdown;
        }
    }

    return Number(

        maxDrawdown.toFixed(
            2
        )
    );
}