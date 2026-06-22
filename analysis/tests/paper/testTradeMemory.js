import {

    saveTrade,

    loadMemory

}
from "./tradeMemory.js";

saveTrade({

    symbol:
        "BTCUSD",

    strategy:
        "EMA_TREND",

    regime:
        "TRENDING",

    pnl:
        125
});

console.log(

    loadMemory()
);