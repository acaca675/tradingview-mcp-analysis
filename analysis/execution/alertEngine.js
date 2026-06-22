export function generateAlerts({

    confidence,

    drawdown,

    regimeDrift,

    breakout

}) {

    const alerts = [];

    if (
        confidence > 85
    ) {

        alerts.push(
            "HIGH CONFIDENCE SETUP"
        );
    }

    if (
        drawdown > 5
    ) {

        alerts.push(
            "PORTFOLIO DRAWDOWN WARNING"
        );
    }

    if (
        regimeDrift
    ) {

        alerts.push(
            "REGIME CHANGE DETECTED"
        );
    }

    if (
        breakout
    ) {

        alerts.push(
            "BREAKOUT DETECTED"
        );
    }

    return alerts;
}