const markets = [

    {
        symbol: "BTCUSD",
        confidence: 75,
        rr: 2.0,
        decision: "SELL"
    },

    {
        symbol: "ETHUSD",
        confidence: 82,
        rr: 2.8,
        decision: "BUY"
    },

    {
        symbol: "SOLUSD",
        confidence: 88,
        rr: 3.1,
        decision: "BUY"
    },

    {
        symbol: "XRPUSD",
        confidence: 71,
        rr: 2.2,
        decision: "BUY"
    }

];

const ranked = markets.sort(
    (a, b) =>
        (b.confidence * b.rr) -
        (a.confidence * a.rr)
);

console.log("");
console.log("========================");
console.log("TOP MARKET SETUPS");
console.log("========================");
console.log("");

ranked.forEach((market, index) => {

    console.log(
        `${index + 1}. ${market.symbol}`
    );

    console.log(
        `   Confidence : ${market.confidence}`
    );

    console.log(
        `   RR         : ${market.rr}`
    );

    console.log(
        `   Decision   : ${market.decision}`
    );

    console.log("");
});