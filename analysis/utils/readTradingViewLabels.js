import fs from "fs";
import { parseLabels } from "./labelParser.js";

const raw = fs.readFileSync(
    "./labels.json",
    "utf8"
);

const data = JSON.parse(raw);

let allLabels = [];

for (const study of data.studies) {

    if (!study.labels) continue;

    allLabels.push(...study.labels);
}

const result = parseLabels(allLabels);

console.log(result);