import { execSync } from "child_process";

export function getQuote() {

    const raw = execSync(
        "node ../src/cli/index.js quote",
        {
            encoding: "utf8"
        }
    );

    return JSON.parse(raw);
}

export function getValues() {

    const raw = execSync(
        "node ../src/cli/index.js values",
        {
            encoding: "utf8"
        }
    );

    return JSON.parse(raw);
}

export function getLabels() {

    const raw = execSync(
        "node ../src/cli/index.js data labels",
        {
            encoding: "utf8"
        }
    );

    return JSON.parse(raw);
}