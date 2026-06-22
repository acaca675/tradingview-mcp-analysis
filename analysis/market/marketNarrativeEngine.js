export function buildNarrative({

    trend,

    structure,

    volume,

    context,

    support,

    resistance,

    currentPrice

}) {

    const narratives = [];

    narratives.push(

        `Trend saat ini ${trend}.`
    );

    narratives.push(

        `Market structure menunjukkan ${structure}.`
    );

    narratives.push(

        `Volume berada pada kondisi ${volume}.`
    );

    const supportDistance =

        (
            (
                currentPrice -
                support
            )

            /

            support
        ) * 100;

    const resistanceDistance =

        (
            (
                resistance -
                currentPrice
            )

            /

            currentPrice
        ) * 100;

    narratives.push(

        `Harga berada ${supportDistance.toFixed(2)}% di atas support.`
    );

    narratives.push(

        `Resistance utama berjarak ${resistanceDistance.toFixed(2)}%.`
    );

    narratives.push(

        `Konteks market saat ini ${context}.`
    );

    return narratives.join(
        " "
    );
}