import fs from "fs";
import path from "path";

let totalFiles = 0;
let totalFolders = 0;
let emptyFolders = [];
let emptyFiles = [];
let jsFiles = 0;

function scan(dir) {

    const items =
        fs.readdirSync(dir);

    if (items.length === 0) {
        emptyFolders.push(dir);
    }

    totalFolders++;

    for (const item of items) {

        const full =
            path.join(dir, item);

        const stat =
            fs.statSync(full);

        if (stat.isDirectory()) {

            scan(full);

        } else {

            totalFiles++;

            if (
                item.endsWith(".js")
            ) {
                jsFiles++;
            }

            if (
                stat.size === 0
            ) {
                emptyFiles.push(full);
            }
        }
    }
}

scan(".");

console.log("");
console.log("====================================");
console.log("PROJECT HEALTH REPORT");
console.log("====================================");
console.log("");

console.table([
    {
        totalFolders,
        totalFiles,
        jsFiles,
        emptyFolders:
            emptyFolders.length,
        emptyFiles:
            emptyFiles.length
    }
]);

if (
    emptyFolders.length
) {

    console.log("");
    console.log(
        "EMPTY FOLDERS"
    );

    console.table(
        emptyFolders.map(
            folder => ({
                folder
            })
        )
    );
}

if (
    emptyFiles.length
) {

    console.log("");
    console.log(
        "EMPTY FILES"
    );

    console.table(
        emptyFiles.map(
            file => ({
                file
            })
        )
    );
}

console.log("");