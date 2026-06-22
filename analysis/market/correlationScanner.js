import fs from "fs";

import {
    correlation
}
from "./correlationEngine.js";

function loadSeries(
    symbol
) {

    const raw =
        fs.readFileSync(
            `./${symbol}.json`,
            "utf8"
        );

    const data =
        JSON.parse(raw);

    return data.bars.map(
        bar =>
            bar.close
    );
}

export function scanCorrelations(
    symbols
) {

    const correlations = {};

    for (
        let i = 0;
        i < symbols.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < symbols.length;
            j++
        ) {

            const a =
                symbols[i];

            const b =
                symbols[j];

            correlations[
                `${a}-${b}`
            ] = correlation(

                loadSeries(a),

                loadSeries(b)
            );
        }
    }

    return correlations;
}