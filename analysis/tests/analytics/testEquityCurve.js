import {
    generateEquityCurve
}
from "./equityCurve.js";

const trades = [

    {
        id: 1,
        pnl: 100
    },

    {
        id: 2,
        pnl: -50
    },

    {
        id: 3,
        pnl: 200
    },

    {
        id: 4,
        pnl: -25
    }
];

console.log(

    generateEquityCurve(

        trades,

        10000
    )
);