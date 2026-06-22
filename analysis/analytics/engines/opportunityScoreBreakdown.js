export function calculateOpportunityScore({

    trendScore,

    structureScore,

    volumeScore,

    contextScore,

    rrScore

}) {

    const total =

        trendScore +

        structureScore +

        volumeScore +

        contextScore +

        rrScore;

    return {

        trendScore,

        structureScore,

        volumeScore,

        contextScore,

        rrScore,

        total
    };
}