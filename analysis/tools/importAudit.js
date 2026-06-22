import fs from "fs";
import path from "path";

function scan(dir) {
    const items = fs.readdirSync(dir);

    for (const item of items) {

        const full =
            path.join(dir, item);

        const stat =
            fs.statSync(full);

        if (stat.isDirectory()) {
            scan(full);
            continue;
        }

        if (!item.endsWith(".js"))
            continue;

        const text =
            fs.readFileSync(
                full,
                "utf8"
            );

        const imports =
            text.match(
                /from\s+["'](.*?)["']/g
            ) || [];

        imports.forEach(i => {

            const target =
                i
                    .replace("from","")
                    .replace(/['"]/g,"")
                    .trim();

            if (
                target.startsWith(".")
            ) {

                const resolved =
                    path.resolve(
                        path.dirname(full),
                        target
                    );

                if (
                    !fs.existsSync(
                        resolved
                    ) &&
                    !fs.existsSync(
                        resolved + ".js"
                    )
                ) {

                    console.log(
                        "\nBROKEN:",
                        full
                    );

                    console.log(
                        " ->",
                        target
                    );
                }
            }
        });
    }
}

scan(".");