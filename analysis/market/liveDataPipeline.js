import fs from "fs";

export function loadLiveData(
    symbol
) {

    const file =
        `./${symbol}.json`;

    if (
        !fs.existsSync(file)
    ) {

        return null;
    }

    const raw =
        fs.readFileSync(
            file,
            "utf8"
        );

    const data =
        JSON.parse(raw);

    return data.bars;
}