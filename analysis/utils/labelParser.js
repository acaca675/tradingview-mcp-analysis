export function parseLabels(labels) {

    const result = {
        entry: null,
        sl: null,
        tp1: null,
        tp2: null,
        tp3: null,
        valid: false
    };

    for (const label of labels) {

        const text =
            String(
                label.text || ""
            ).toUpperCase();

        if (
            text.includes("ENTRY")
        ) {
            result.entry =
                label.price;
        }

        if (
            text.startsWith("SL") ||
            text.includes("STOP")
        ) {
            result.sl =
                label.price;
        }

        if (
            text.includes("TP1")
        ) {
            result.tp1 =
                label.price;
        }

        if (
            text.includes("TP2")
        ) {
            result.tp2 =
                label.price;
        }

        if (
            text.includes("TP3")
        ) {
            result.tp3 =
                label.price;
        }
    }

    const tp =
        result.tp2 ||
        result.tp1 ||
        result.tp3;

    if (
        result.entry !== null &&
        result.sl !== null &&
        tp !== null &&
        result.entry !== result.sl &&
        result.entry !== tp &&
        result.sl !== tp
    ) {
        result.valid = true;
    }

    return result;
}