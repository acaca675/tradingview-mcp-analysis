export function correlation(
    seriesA,
    seriesB
) {

    const n =
        Math.min(
            seriesA.length,
            seriesB.length
        );

    const a =
        seriesA.slice(-n);

    const b =
        seriesB.slice(-n);

    const avgA =
        a.reduce(
            (x, y) => x + y
        ) / n;

    const avgB =
        b.reduce(
            (x, y) => x + y
        ) / n;

    let numerator = 0;
    let denomA = 0;
    let denomB = 0;

    for (
        let i = 0;
        i < n;
        i++
    ) {

        numerator +=
            (a[i] - avgA) *
            (b[i] - avgB);

        denomA +=
            Math.pow(
                a[i] - avgA,
                2
            );

        denomB +=
            Math.pow(
                b[i] - avgB,
                2
            );
    }

    return (
        numerator /
        Math.sqrt(
            denomA * denomB
        )
    );
}