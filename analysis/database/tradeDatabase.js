import fs from "fs";

const DB_FILE =
    "./data/trade_database.json";

export function saveTrade(
    trade
) {

    let db = [];

    if (
        fs.existsSync(DB_FILE)
    ) {

        db = JSON.parse(
            fs.readFileSync(
                DB_FILE,
                "utf8"
            )
        );
    }

    db.push(trade);

    fs.writeFileSync(
        DB_FILE,
        JSON.stringify(
            db,
            null,
            2
        )
    );

    return db.length;
}

export function loadTrades() {

    if (
        !fs.existsSync(DB_FILE)
    ) {

        return [];
    }

    return JSON.parse(
        fs.readFileSync(
            DB_FILE,
            "utf8"
        )
    );
}