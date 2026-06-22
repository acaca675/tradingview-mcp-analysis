export function correlationFilter(

    candidates,

    correlations,

    threshold = 0.85

) {

    const selected = [];

    for (
        const asset
        of candidates
    ) {

        let correlated =
            false;

        for (
            const chosen
            of selected
        ) {

            const key =
                `${asset.symbol}-${chosen.symbol}`;

            const reverse =
                `${chosen.symbol}-${asset.symbol}`;

            const corr =
                correlations[key]
                ??
                correlations[reverse]
                ??
                0;

            if (
                Math.abs(corr)
                >= threshold
            ) {

                correlated =
                    true;

                break;
            }
        }

        if (
            !correlated
        ) {

            selected.push(
                asset
            );
        }
    }

    return selected;
}