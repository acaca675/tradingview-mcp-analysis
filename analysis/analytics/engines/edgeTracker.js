export function trackEdge({

    current,

    previous

}) {

    let status =
        "STABLE";

    if (

        current.winRate >
        previous.winRate

        &&

        current.profitFactor >
        previous.profitFactor

    ) {

        status =
            "IMPROVING";
    }

    if (

        current.winRate <
        previous.winRate

        &&

        current.profitFactor <
        previous.profitFactor

    ) {

        status =
            "DETERIORATING";
    }

    return {

        current,

        previous,

        status
    };
}