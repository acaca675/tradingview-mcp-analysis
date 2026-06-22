import {
    calculateOpportunityScore
}
from "./opportunityScoreBreakdown.js";

console.table(

    calculateOpportunityScore({

        trendScore: 25,

        structureScore: 25,

        volumeScore: 15,

        contextScore: 20,

        rrScore: 18
    })
);