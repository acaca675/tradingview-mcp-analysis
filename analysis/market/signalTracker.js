import fs from "fs";

const FILE =
    "./signal_history.json";

export function saveSignal(
    signal
) {

    let history = [];

    if (
        fs.existsSync(FILE)
    ) {

        history =
            JSON.parse(

                fs.readFileSync(
                    FILE,
                    "utf8"
                )
            );
    }

    history.push({

        timestamp:
            Date.now(),

        ...signal
    });

    fs.writeFileSync(

        FILE,

        JSON.stringify(

            history,

            null,

            2
        )
    );
}

export function loadSignals() {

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