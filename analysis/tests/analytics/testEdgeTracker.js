import {
    trackEdge
}
from "./edgeTracker.js";

console.log("");

console.log(
"EDGE TRACKER"
);

console.log("");

console.dir(

    trackEdge({

        current: {

            winRate: 61,

            profitFactor: 1.8
        },

        previous: {

            winRate: 54,

            profitFactor: 1.2
        }
    }),

    {
        depth:null
    }
);

console.log("");