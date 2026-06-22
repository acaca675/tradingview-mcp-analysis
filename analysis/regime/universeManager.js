import fs from "fs";

export function getAvailableMarkets() {

    return fs

        .readdirSync(".")

        .filter(

            file =>

                file.endsWith(
                    ".json"
                )
        )

        .map(

            file =>

                file.replace(
                    ".json",
                    ""
                )
        );
}