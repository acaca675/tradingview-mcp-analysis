import fs from "fs";

const JOURNAL_FILE =
    "./trade_journal.json";

function ensureJournalExists() {

    if (
        !fs.existsSync(
            JOURNAL_FILE
        )
    ) {

        fs.writeFileSync(

            JOURNAL_FILE,

            JSON.stringify(
                [],
                null,
                4
            )
        );
    }
}

export function saveTrade(
    trade
) {

    ensureJournalExists();

    const journal =
        JSON.parse(

            fs.readFileSync(
                JOURNAL_FILE,
                "utf8"
            )
        );

    journal.push({

        id:
            Date.now(),

        date:
            new Date()
                .toISOString(),

        ...trade
    });

    fs.writeFileSync(

        JOURNAL_FILE,

        JSON.stringify(
            journal,
            null,
            4
        )
    );
}

export function getJournal() {

    ensureJournalExists();

    return JSON.parse(

        fs.readFileSync(
            JOURNAL_FILE,
            "utf8"
        )
    );
}

export function clearJournal() {

    fs.writeFileSync(

        JOURNAL_FILE,

        JSON.stringify(
            [],
            null,
            4
        )
    );
}