import {
    analyzeMistakes
}
from "./mistakeAnalyzer.js";

const reviews = [

{
    notes: [

        "Low confidence entry",

        "Risk reward too small"
    ]
},

{
    notes: [

        "Low confidence entry"
    ]
},

{
    notes: [

        "Trade taken against context"
    ]
},

{
    notes: [

        "Low confidence entry"
    ]
}

];

console.log("");

console.log(
"MISTAKE ANALYSIS"
);

console.log("");

console.table(

    analyzeMistakes(
        reviews
    )
);

console.log("");