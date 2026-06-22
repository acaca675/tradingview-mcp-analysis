import fs from "fs";

function shuffle(array) {

    const arr = [...array];

    for (
        let i = arr.length - 1;
        i > 0;
        i--
    ) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [arr[i], arr[j]] =
        [arr[j], arr[i]];
    }

    return arr;
}

const trades =
    JSON.parse(

        fs.readFileSync(
            "./trade_memory_v2.json",
            "utf8"
        )
    );

const RUNS = 1000;

const START_CAPITAL =
    10000;

const simulations = [];

for (
    let run = 0;
    run < RUNS;
    run++
) {

    const shuffled =
        shuffle(trades);

    let capital =
        START_CAPITAL;

    let peak =
        START_CAPITAL;

    let maxDD = 0;

    const equityCurve = [];

    for (
        const trade
        of shuffled
    ) {

        capital *=
            (
                1 +
                trade.pnl / 100
            );

        equityCurve.push(
            Number(
                capital.toFixed(2)
            )
        );

        if (
            capital > peak
        ) {

            peak = capital;
        }

        const dd =

            (
                (
                    peak -
                    capital
                ) /
                peak
            ) * 100;

        if (
            dd > maxDD
        ) {

            maxDD = dd;
        }
    }

    simulations.push({

        endingCapital:

            Number(
                capital.toFixed(2)
            ),

        maxDrawdown:

            Number(
                maxDD.toFixed(2)
            ),

        equityCurve
    });
}

/*
====================================
SORT CAPITAL
====================================
*/

const capitalSorted =
    [...simulations]

        .sort(
            (a,b)=>

                a.endingCapital -
                b.endingCapital
        );

const worstCapital =
    capitalSorted[0];

const medianCapital =
    capitalSorted[
        Math.floor(
            capitalSorted.length / 2
        )
    ];

const bestCapital =
    capitalSorted[
        capitalSorted.length - 1
    ];

/*
====================================
SORT DRAWDOWN
====================================
*/

const ddSorted =
    [...simulations]

        .sort(
            (a,b)=>

                a.maxDrawdown -
                b.maxDrawdown
        );

const bestDD =
    ddSorted[0];

const medianDD =
    ddSorted[
        Math.floor(
            ddSorted.length / 2
        )
    ];

const worstDD =
    ddSorted[
        ddSorted.length - 1
    ];

/*
====================================
AVERAGES
====================================
*/

const avgCapital =

    simulations.reduce(

        (sum,s)=>

            sum +
            s.endingCapital,

        0

    ) /

    simulations.length;

const avgDD =

    simulations.reduce(

        (sum,s)=>

            sum +
            s.maxDrawdown,

        0

    ) /

    simulations.length;

/*
====================================
CONFIDENCE INTERVAL
====================================
*/

const p95Index =
    Math.floor(
        simulations.length *
        0.05
    );

const p95Capital =
    capitalSorted[
        p95Index
    ].endingCapital;

console.log("");

console.log(
"===================================="
);

console.log(
"MONTE CARLO V3"
);

console.log(
"===================================="
);

console.log("");

console.log(
"CAPITAL DISTRIBUTION"
);

console.table([{

    simulations:
        RUNS,

    worstCapital:
        worstCapital.endingCapital,

    p95Capital,

    medianCapital:
        medianCapital.endingCapital,

    bestCapital:
        bestCapital.endingCapital,

    avgCapital:
        Number(
            avgCapital.toFixed(2)
        )
}]);

console.log("");

console.log(
"DRAWDOWN DISTRIBUTION"
);

console.table([{

    bestDD:
        bestDD.maxDrawdown,

    medianDD:
        medianDD.maxDrawdown,

    worstDD:
        worstDD.maxDrawdown,

    avgDD:
        Number(
            avgDD.toFixed(2)
        )
}]);

console.log("");

console.log(
"FINAL ASSESSMENT"
);

const robust =

    medianDD.maxDrawdown < 25

    &&

    p95Capital > 10000;

console.table([{

    robust,

    recommendation:

        robust

            ? "PASS"

            : "FAIL"
}]);

console.log("");