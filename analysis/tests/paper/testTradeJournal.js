import {

    saveTrade,

    getJournal,

    clearJournal

}
from "./tradeJournal.js";

clearJournal();

saveTrade({

    symbol:
        "BTCUSD",

    direction:
        "BUY",

    entry:
        60000,

    exit:
        60500,

    pnl:
        500,

    rr:
        2,

    result:
        "WIN"
});

saveTrade({

    symbol:
        "ETHUSD",

    direction:
        "SELL",

    entry:
        2000,

    exit:
        2050,

    pnl:
        -50,

    rr:
        -1,

    result:
        "LOSS"
});

console.log(
    getJournal()
);