import fs from "fs";

export function getAvailableMarkets() {

    return fs

        .readdirSync(".")

        .filter(

            file =>

                /^[A-Z0-9]+USD\.json$/
                .test(file)

        )

        .map(

            file =>

                file.replace(
                    ".json",
                    ""
                )

        );
}