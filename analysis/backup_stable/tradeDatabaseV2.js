import fs from "fs";

const FILE = "./data/trade_memory_v3.json";

export function saveTrade(trade) {

    let trades = [];

    if (fs.existsSync(FILE)) {

        trades = JSON.parse(
            fs.readFileSync(
                FILE,
                "utf8"
            )
        );
    }

    trades.push(trade);

    fs.writeFileSync(
        FILE,
        JSON.stringify(
            trades,
            null,
            2
        )
    );
}

export function loadTrades() {

    if (!fs.existsSync(FILE)) {
        return [];
    }

    return JSON.parse(
        fs.readFileSync(
            FILE,
            "utf8"
        )
    );
}

/*
Compatibility aliases
*/

export const saveTradeToDatabase =
    saveTrade;

export const loadTradeDatabase =
    loadTrades;