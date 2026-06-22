import fs from "fs";
import path from "path";

const imports = [];

function scan(dir) {

    const files = fs.readdirSync(dir);

    for (const file of files) {

        const fullPath =
            path.join(dir, file);

        const stat =
            fs.statSync(fullPath);

        if (stat.isDirectory()) {

            if (
                file === "node_modules" ||
                file === "archive"
            ) {
                continue;
            }

            scan(fullPath);

            continue;
        }

        if (!file.endsWith(".js")) {
            continue;
        }

        const content =
            fs.readFileSync(
                fullPath,
                "utf8"
            );

        const matches =
            content.matchAll(
                /from\s+["'](.+?)["']/g
            );

        for (const m of matches) {

            imports.push({

                file: fullPath,

                dependency:
                    m[1]
            });
        }
    }
}

scan(".");

console.table(imports);