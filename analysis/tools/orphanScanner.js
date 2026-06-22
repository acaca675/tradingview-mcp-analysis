import fs from "fs";
import path from "path";

const allFiles = [];
const referenced = new Set();

function scan(dir) {

    const files = fs.readdirSync(dir);

    for (const file of files) {

        const full =
            path.join(dir, file);

        const stat =
            fs.statSync(full);

        if (stat.isDirectory()) {

            if (
                file === "archive" ||
                file === "node_modules"
            ) {
                continue;
            }

            scan(full);

            continue;
        }

        if (
            file.endsWith(".js")
        ) {

            allFiles.push(full);

            const txt =
                fs.readFileSync(
                    full,
                    "utf8"
                );

            const matches =
                txt.matchAll(
                    /from\s+["'](.+?)["']/g
                );

            for (
                const m
                of matches
            ) {

                referenced.add(
                    m[1]
                );
            }
        }
    }
}

scan(".");

console.log(
    "\nPOSSIBLE ORPHANS\n"
);

allFiles.forEach(file => {

    const name =
        path.basename(file);

    let used = false;

    referenced.forEach(dep => {

        if (
            dep.includes(
                name.replace(
                    ".js",
                    ""
                )
            )
        ) {
            used = true;
        }
    });

    if (!used) {

        console.log(file);
    }
});