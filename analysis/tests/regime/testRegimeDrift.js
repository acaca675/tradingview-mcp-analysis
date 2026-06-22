import {
    detectRegimeDrift
}
from "./regimeDriftDetector.js";

console.log(

    detectRegimeDrift({

        previousRegime:
            "TRENDING",

        currentRegime:
            "VOLATILE",

        confidence:
            82
    })
);