import {
    manageTrades
}
from "./liveTradeManager.js";

console.table(

    manageTrades([

        {
            symbol:"ADAUSD",
            pnlPercent:6
        },

        {
            symbol:"ETHUSD",
            pnlPercent:-3
        },

        {
            symbol:"BTCUSD",
            pnlPercent:1
        }
    ])
);