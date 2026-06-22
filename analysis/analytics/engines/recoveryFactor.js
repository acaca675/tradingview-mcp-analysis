export function calculateRecoveryFactor({

    totalProfit,

    maxDrawdown

}) {

    if (
        maxDrawdown === 0
    ) {

        return 999;
    }

    return Number(

        (
            totalProfit /

            maxDrawdown
        ).toFixed(2)
    );
}