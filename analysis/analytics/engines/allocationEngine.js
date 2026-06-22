export function allocateCapital({

    capital,

    setups

}) {

    const totalScore =
        setups.reduce(

            (sum, setup) =>

                sum +
                setup.score,

            0
        );

    return setups.map(

        setup => {

            const weight =

                setup.score /
                totalScore;

            return {

                symbol:
                    setup.symbol,

                score:
                    setup.score,

                allocation:
                    Number(

                        (
                            capital *
                            weight
                        ).toFixed(2)
                    )
            };
        }
    );
}