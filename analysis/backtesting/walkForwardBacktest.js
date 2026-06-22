import fs from "fs";

const raw =
    fs.readFileSync(
        "./btc_ohlcv_clean.json",
        "utf8"
    );

const data =
    JSON.parse(raw);

const bars =
    data.bars;

// =====================
// SPLIT DATA
// =====================

const splitIndex =
    Math.floor(
        bars.length * 0.7
    );

const trainData =
    bars.slice(
        0,
        splitIndex
    );

const testData =
    bars.slice(
        splitIndex
    );

// =====================
// SIMPLE STRATEGY
// =====================

function runStrategy(
    dataset
) {

    let wins = 0;
    let losses = 0;

    for (
        let i = 20;
        i < dataset.length - 1;
        i++
    ) {

        const current =
            dataset[i];

        const previous =
            dataset[i - 1];

        let direction =
            null;

        if (
            current.close >
            previous.close
        ) {

            direction =
                "BUY";
        }

        else if (
            current.close <
            previous.close
        ) {

            direction =
                "SELL";
        }

        else {

            continue;
        }

        const nextBar =
            dataset[i + 1];

        if (
            direction === "BUY"
        ) {

            if (
                nextBar.close >
                current.close
            ) {

                wins++;
            }

            else {

                losses++;
            }
        }

        else {

            if (
                nextBar.close <
                current.close
            ) {

                wins++;
            }

            else {

                losses++;
            }
        }
    }

    const total =
        wins + losses;

    return {

        trades:
            total,

        wins,

        losses,

        winRate:
            total > 0

                ? (
                    wins /
                    total *
                    100
                ).toFixed(2)

                : 0
    };
}

// =====================
// RUN
// =====================

const trainResult =
    runStrategy(
        trainData
    );

const testResult =
    runStrategy(
        testData
    );

console.log("");

console.log(
"===================================="
);

console.log(
"WALK FORWARD BACKTEST"
);

console.log(
"===================================="
);

console.log("");

console.log(
"TRAIN DATA"
);

console.log(
trainResult
);

console.log("");

console.log(
"TEST DATA"
);

console.log(
testResult
);

console.log("");