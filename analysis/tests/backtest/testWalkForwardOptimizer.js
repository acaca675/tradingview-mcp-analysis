import {
    walkForwardOptimize
}
from "./walkForwardOptimizer.js";

const data =
    Array.from(
        {
            length: 300
        },
        (_, i) => i
    );

console.log(
    walkForwardOptimize(
        data
    )
);