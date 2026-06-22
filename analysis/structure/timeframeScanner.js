import { execSync } from "child_process";

const timeframes = [
    "15",
    "60",
    "240"
];

for (const tf of timeframes) {

    console.log(
        `Checking TF ${tf}`
    );

    execSync(
    `node ../src/cli/index.js timeframe ${tf}`
);

await new Promise(
    resolve =>
        setTimeout(
            resolve,
            5000
        )
);

    const output =
        execSync(
            "node analyze.js",
            {
                encoding: "utf8"
            }
        );

    console.log(output);
}