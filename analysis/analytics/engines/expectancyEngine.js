export function calculateExpectancy({

    winRate,

    avgWin,

    avgLoss

}) {

    const pWin =
        winRate / 100;

    const pLoss =
        1 - pWin;

    return (

        pWin *
        avgWin

    ) -

    (

        pLoss *
        avgLoss

    );
}