import {
    analyzeRegimePerformance
}
from "./regimePerformanceAnalyzer.js";

import {
    buildTradeIntelligence
}
from "./tradeIntelligenceV2.js";

import {
    rotateStrategy
}
from "./strategyRotationEngineV2.js";

import {
    monitorEdge
}
from "./edgeMonitor.js";

console.log("");
console.log("REGIME");
console.table(
    analyzeRegimePerformance()
);

console.log("");
console.log("INTELLIGENCE");
console.log(
    buildTradeIntelligence()
);

console.log("");
console.log("ROTATION");
console.log(
    rotateStrategy()
);

console.log("");
console.log("EDGE");
console.log(
    monitorEdge()
);