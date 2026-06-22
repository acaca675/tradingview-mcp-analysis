export function createDailyBriefing({

    health,

    opportunities,

    portfolio

}) {

    const top =
        opportunities[0];

    return {

        date:
            new Date()
            .toISOString(),

        marketHealth:
            health.overall,

        topOpportunity:
            top,

        watchlist:
            opportunities
            .slice(1),

        portfolio
    };
}