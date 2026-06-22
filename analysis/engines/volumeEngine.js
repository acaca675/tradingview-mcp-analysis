export function analyzeVolume(bars) {

    const volumes =
        bars.map(
            x => x.volume
        );

    const current =
        volumes[
            volumes.length - 1
        ];

    const avg =
        volumes.reduce(
            (a,b)=>a+b,
            0
        ) /
        volumes.length;

    const ratio =
        current / avg;

    if (ratio > 2) {

        return {

            state:
                "EXTREME",

            score: 100
        };
    }

    if (ratio > 1.5) {

        return {

            state:
                "HIGH",

            score: 80
        };
    }

    if (ratio > 1) {

        return {

            state:
                "NORMAL",

            score: 60
        };
    }

    return {

        state:
            "LOW",

        score: 30
    };
}