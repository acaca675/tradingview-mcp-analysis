export function adaptiveSize({

    confidence,

    rr

}) {

    let risk = 0.5;

    if (
        confidence >= 90
    ) {

        risk += 1;
    }

    else if (
        confidence >= 80
    ) {

        risk += 0.5;
    }

    if (
        rr >= 3
    ) {

        risk += 0.5;
    }

    return Math.min(
        risk,
        2
    );
}