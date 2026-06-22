export function findSwings(bars, lookback = 2) {

    const swingHighs = [];
    const swingLows = [];

    for (let i = lookback; i < bars.length - lookback; i++) {

        let isHigh = true;
        let isLow = true;

        for (let j = 1; j <= lookback; j++) {

            if (bars[i].high <= bars[i - j].high) isHigh = false;
            if (bars[i].high <= bars[i + j].high) isHigh = false;

            if (bars[i].low >= bars[i - j].low) isLow = false;
            if (bars[i].low >= bars[i + j].low) isLow = false;
        }

        if (isHigh) {
            swingHighs.push({
                index: i,
                price: bars[i].high
            });
        }

        if (isLow) {
            swingLows.push({
                index: i,
                price: bars[i].low
            });
        }
    }

    return {
        swingHighs,
        swingLows
    };
}