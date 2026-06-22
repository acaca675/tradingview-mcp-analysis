import { execSync } from "child_process";

const symbols = [
    "BTCUSD",
    "ETHUSD",
    "SOLUSD",
    "XRPUSD",
    "ADAUSD"
];

const results = [];

function sleep(ms) {

    return new Promise(
        resolve =>
            setTimeout(
                resolve,
                ms
            )
    );
}

for (const symbol of symbols) {

    console.log(
        `Scanning ${symbol}...`
    );

    try {

        execSync(
            `node ../src/cli/index.js symbol ${symbol}`,
            {
                encoding: "utf8"
            }
        );

        await sleep(5000);

        const output =
            execSync(
                "node analyze.js",
                {
                    encoding: "utf8"
                }
            );

        // =====================
        // Ambil field satu-satu
        // =====================

        const confidenceMatch =
            output.match(
                /confidence:\s*(\d+)/
            );

        const rrMatch =
            output.match(
                /rr:\s*([\d.]+)/
            );

        const decisionMatch =
            output.match(
                /decision:\s*'([^']+)'/
            );

        const trendMatch =
            output.match(
                /trend:\s*'([^']+)'/
            );

        const rankingMatch =
            output.match(
                /rankingScore:\s*([\d.]+)/
            );

        const confidence =
            confidenceMatch
                ? Number(
                    confidenceMatch[1]
                )
                : 0;

        const rr =
            rrMatch
                ? Number(
                    rrMatch[1]
                )
                : 0;

        const decision =
            decisionMatch
                ? decisionMatch[1]
                : "UNKNOWN";

        const trend =
            trendMatch
                ? trendMatch[1]
                : "unknown";

        const rankingScore =
            rankingMatch
                ? Number(
                    rankingMatch[1]
                )
                : 0;

        results.push({

            symbol,

            trend,

            confidence,

            rr,

            decision,

            score:
                rankingScore
        });

    } catch (error) {

        console.log(
            `${symbol} failed`
        );

        console.log(
            error.message
        );
    }
}

results.sort(
    (a, b) =>
        b.score - a.score
);

console.log("");
console.log(
"======================================"
);

console.log(
"TOP MARKET SETUPS"
);

console.log(
"======================================"
);

results.forEach(
    (
        market,
        index
    ) => {

        console.log("");

        console.log(
            `#${index + 1}`
        );

        console.log(
            `Symbol      : ${market.symbol}`
        );

        console.log(
            `Trend       : ${market.trend}`
        );

        console.log(
            `Confidence  : ${market.confidence}`
        );

        console.log(
            `RR          : ${market.rr}`
        );

        console.log(
            `Decision    : ${market.decision}`
        );

        console.log(
            `Score       : ${market.score}`
        );
    }
);