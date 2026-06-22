import fs from "fs";

const FILE =
    "./trade_memory.json";

export function loadMemory() {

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

export function saveTrade(

    trade
) {

    const memory =
        loadMemory();

    memory.push(
        trade
    );

    fs.writeFileSync(

        FILE,

        JSON.stringify(

            memory,

            null,

            2
        )
    );
}