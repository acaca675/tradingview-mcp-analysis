export function calculateInvalidation({

    trend,

    support,

    resistance

}) {

    if (
        trend ===
        "BULLISH"
    ) {

        return {

            invalidationLevel:
                support,

            reason:
                "Bullish structure broken"
        };
    }

    return {

        invalidationLevel:
            resistance,

        reason:
            "Bearish structure broken"
    };
}