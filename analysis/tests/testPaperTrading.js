import { runPaperTradingFramework }
from "../paper/paperTradingFramework.js";

const result =
    runPaperTradingFramework({

        trades: [

            {
                symbol: "BTCUSD",
                direction: "BUY",
                confidence: 95,
                entry: 60000,
                stopLoss: 59000,
                takeProfit: 62000
            }
        ]
    });

console.log(result);