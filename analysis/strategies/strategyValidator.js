export function validateStrategy(
    metrics
) {

    let grade =
        "FAIL";

    if (

        metrics.profitFactor >
        2

        &&

        metrics.winRate >
        55

    ) {

        grade =
            "A";
    }

    else if (

        metrics.profitFactor >
        1.5

        &&

        metrics.winRate >
        50

    ) {

        grade =
            "B";
    }

    else if (

        metrics.profitFactor >
        1

    ) {

        grade =
            "C";
    }

    return {

        grade,

        valid:

            grade !==
            "FAIL"
    };
}