import {
    buildDataset
}
from "./datasetBuilder.js";

import {
    predictRegime
}
from "./regimePredictor.js";

import {
    predictStrategy
}
from "./strategyPredictor.js";

import {
    forecastPortfolio
}
from "./portfolioForecast.js";

console.log("");

console.log(
"===================================="
);

console.log(
"MASTER TRADING SYSTEM V11"
);

console.log(
"===================================="
);

console.log("");

const dataset =
    buildDataset();

console.log(
"DATASET SIZE"
);

console.log(
    dataset.length
);

console.log("");

const regime =
    predictRegime(

        45,

        80
    );

console.log(
"PREDICTED REGIME"
);

console.log(
    regime
);

console.log("");

const strategy =
    predictStrategy(
        regime
    );

console.log(
"SELECTED STRATEGY"
);

console.log(
    strategy
);

console.log("");

const forecast =
    forecastPortfolio(

        10000,

        5,

        12
    );

console.log(
"PORTFOLIO FORECAST"
);

console.table(
    forecast
);

console.log("");