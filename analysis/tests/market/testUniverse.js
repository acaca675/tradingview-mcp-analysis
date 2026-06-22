import {

    getAllMarkets,

    getMarketsByCategory

}
from "./universeManager.js";

console.log("");

console.log(
"ALL MARKETS"
);

console.log(
    getAllMarkets()
);

console.log("");

console.log(
"CRYPTO"
);

console.log(
    getMarketsByCategory(
        "crypto"
    )
);

console.log("");