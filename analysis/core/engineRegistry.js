import { analyzeMarketStructure } from "../engines/marketStructure.js";
import { detectRegime } from "../engines/regimeEngine.js";
import { analyzeVolume } from "../engines/volumeEngine.js";
import { analyzeMomentum } from "../engines/momentumEngine.js";
import { calculateConfidence } from "../engines/confidenceEngine.js";
import { calculateATR, buildATRTrade } from "../engines/atrRiskEngine.js";

export const ENGINE_REGISTRY = {
    regime: detectRegime,
    structure: analyzeMarketStructure,
    volume: analyzeVolume,
    momentum: analyzeMomentum,
    confidence: calculateConfidence,
    atr: calculateATR,
    atrTrade: buildATRTrade
};