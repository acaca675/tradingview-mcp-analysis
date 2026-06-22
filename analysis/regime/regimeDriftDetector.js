export function detectRegimeDrift({

    previousRegime,

    currentRegime,

    confidence

}) {

    return {

        previousRegime,

        currentRegime,

        changed:
            previousRegime !==
            currentRegime,

        confidence
    };
}