import {
    calculateDrawdown
}
from "./drawdownEngine.js";

const result =
    calculateDrawdown([

        10000,
        10500,
        11000,
        9800,
        9500,
        12000,
        11500
    ]);

console.log(result);