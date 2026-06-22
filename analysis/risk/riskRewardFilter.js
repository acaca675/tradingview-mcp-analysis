export function evaluateRiskReward(
    rr
) {

    if (
        rr >= 3
    ) {

        return {

            state:
                "EXCELLENT",

            score: 100
        };
    }

    if (
        rr >= 2
    ) {

        return {

            state:
                "GOOD",

            score: 80
        };
    }

    if (
        rr >= 1.5
    ) {

        return {

            state:
                "ACCEPTABLE",

            score: 60
        };
    }

    return {

        state:
            "BAD",

            score: 20
    };
}