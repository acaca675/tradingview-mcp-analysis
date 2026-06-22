export function strategyKiller({

    strategy,

    winRate,

    totalPnL

}) {

    let active = true;

    let reason = "ACTIVE";

    if (winRate < 30) {

        active = false;
        reason = "LOW_WINRATE";
    }

    if (totalPnL < -200) {

        active = false;
        reason = "NEGATIVE_PNL";
    }

    return {

        strategy,
        active,
        reason
    };
}