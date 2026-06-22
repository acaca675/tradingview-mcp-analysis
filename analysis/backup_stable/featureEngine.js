export function createFeatures(
    trade
) {

    return {

        pnl:
            trade.pnl,

        regimeScore:

            trade.regime ===
            "TRENDING"

                ? 3

                : trade.regime ===
                  "VOLATILE"

                ? 2

                : 1,

        success:
            trade.success
    };
}