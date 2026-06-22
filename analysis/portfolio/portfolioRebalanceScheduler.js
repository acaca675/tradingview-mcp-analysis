export function shouldRebalance({

    lastRebalanceDays,

    threshold

}) {

    return (

        lastRebalanceDays >=
        threshold

    );
}