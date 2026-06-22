import fs from "fs";

const FILE =
    "./data/paper_trades.json";

function loadTrades() {

    if (
        !fs.existsSync(FILE)
    ) {

        return [];
    }

    return JSON.parse(
        fs.readFileSync(
            FILE,
            "utf8"
        )
    );
}

function saveTrades(
    trades
) {

    fs.writeFileSync(

        FILE,

        JSON.stringify(
            trades,
            null,
            2
        )
    );
}

export function openTrade({

    symbol,

    direction,

    entry,

    stopLoss,

    takeProfit,

    size

}) {

    const trades =
        loadTrades();

    const trade = {

        id:
            Date.now(),

        symbol,

        direction,

        entry,

        stopLoss,

        takeProfit,

        size,

        status:
            "OPEN",

        openTime:
            new Date()
                .toISOString()
    };

    trades.push(
        trade
    );

    saveTrades(
        trades
    );

    return trade;
}

export function getTrades({

    status = null

} = {}) {

    const trades =
        loadTrades();

    if (
        !status
    ) {

        return trades;
    }

    return trades.filter(

        trade =>

            trade.status ===
            status
    );
}
export function hasOpenTrade(symbol) {

    const trades =
        loadTrades();

    return trades.some(

        trade =>

            trade.symbol === symbol

            &&

            trade.status === "OPEN"
    );
}