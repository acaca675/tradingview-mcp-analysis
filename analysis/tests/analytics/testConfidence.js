import { calculateConfidence } from "./confidenceEngine.js";

const result = calculateConfidence({
    marketStructure: "LH_LL",
    emaAligned: true,
    volumeValid: true,
    supportResistanceValid: true,
    priceActionValid: true,
    multiTimeframeValid: true
});

console.log(result);