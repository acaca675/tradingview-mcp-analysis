import fs from "fs";

import {
    detectRegime
}
from "./regimeEngine.js";

export function scanRegimes(
    symbols
) {

    const results = [];

    for (
        const symbol
        of symbols
    ) {

        const file =
            `./${symbol}.json`;

        if (
            !fs.existsSync(file)
        ) {

            continue;
        }

        const raw =
            fs.readFileSync(
                file,
                "utf8"
            );

        const data =
            JSON.parse(raw);

        const closes =
            data.bars.map(
                bar =>
                    bar.close
            );

        const regime =
            detectRegime(
                closes
            );

        results.push({

            symbol,

            ...regime
        });
    }

    return results;
}