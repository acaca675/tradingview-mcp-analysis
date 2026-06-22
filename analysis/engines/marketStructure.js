export function analyzeMarketStructure(bars = []) {
    if (!Array.isArray(bars) || bars.length < 30) {
        return {
            trend: "UNKNOWN",
            structure: "UNKNOWN",
            hh: false,
            hl: false,
            lh: false,
            ll: false,
            bos: false,
            choch: false,
            score: 0
        };
    }

    const recent = bars.slice(-30);

    const highs = recent.map(bar => Number(bar.high ?? 0));
    const lows = recent.map(bar => Number(bar.low ?? 0));

    const recentHigh = Math.max(...highs.slice(-10));
    const previousHigh = Math.max(...highs.slice(0, 20));

    const recentLow = Math.min(...lows.slice(-10));
    const previousLow = Math.min(...lows.slice(0, 20));

    const hh = recentHigh > previousHigh;
    const hl = recentLow > previousLow;
    const lh = recentHigh < previousHigh;
    const ll = recentLow < previousLow;

    let trend = "RANGING";
    let structure = "SIDEWAYS";
    let score = 50;

    if (hh && hl) {
        trend = "BULLISH";
        structure = "HH_HL";
        score = 90;
    } else if (lh && ll) {
        trend = "BEARISH";
        structure = "LH_LL";
        score = 90;
    }

    const lastClose = Number(bars[bars.length - 1]?.close ?? 0);
    const prevClose = Number(bars[bars.length - 2]?.close ?? 0);

    const bos =
        (trend === "BULLISH" && lastClose > recentHigh) ||
        (trend === "BEARISH" && lastClose < recentLow);

    const choch =
        (trend === "BULLISH" && prevClose < recentLow) ||
        (trend === "BEARISH" && prevClose > recentHigh);

    return {
        trend,
        structure,
        hh,
        hl,
        lh,
        ll,
        bos,
        choch,
        score
    };
}

export const analyzeStructure = analyzeMarketStructure;
export default analyzeMarketStructure;