export function validateConfidence(

    signals

) {

    const highConfidence =

        signals.filter(

            s =>

                s.confidence >=
                80
        );

    const wins =

        highConfidence.filter(

            s =>

                s.pnl > 0
        );

    const accuracy =

        highConfidence.length

        ?

        (
            wins.length /

            highConfidence.length

        ) * 100

        :

        0;

    return {

        signals:
            highConfidence.length,

        accuracy:

            Number(
                accuracy.toFixed(
                    2
                )
            )
    };
}