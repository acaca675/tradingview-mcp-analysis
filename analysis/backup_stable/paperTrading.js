export class PaperTrading {

    constructor(
        initialBalance = 10000
    ) {

        this.balance =
            initialBalance;

        this.initialBalance =
            initialBalance;

        this.positions = [];

        this.history = [];
    }

    openPosition({

        symbol,

        direction,

        entry,

        stopLoss,

        takeProfit,

        size

    }) {

        const position = {

            id:
                Date.now(),

            symbol,

            direction,

            entry,

            stopLoss,

            takeProfit,

            size,

            status: "OPEN",

            openTime:
                new Date()
                    .toISOString()
        };

        this.positions.push(
            position
        );

        return position;
    }

    closePosition(
        id,
        exitPrice
    ) {

        const position =
            this.positions.find(
                p =>
                    p.id === id
            );

        if (!position) {
            return null;
        }

        let pnl = 0;

        if (
            position.direction ===
            "BUY"
        ) {

            pnl =
                (
                    exitPrice -
                    position.entry
                ) *
                position.size;
        }

        else {

            pnl =
                (
                    position.entry -
                    exitPrice
                ) *
                position.size;
        }

        this.balance += pnl;

        position.status =
            "CLOSED";

        position.exitPrice =
            exitPrice;

        position.pnl =
            pnl;

        position.closeTime =
            new Date()
                .toISOString();

        this.history.push(
            position
        );

        this.positions =
            this.positions.filter(
                p =>
                    p.id !== id
            );

        return position;
    }

    getStats() {

        const wins =
            this.history.filter(
                t => t.pnl > 0
            ).length;

        const losses =
            this.history.filter(
                t => t.pnl <= 0
            ).length;

        const total =
            this.history.length;

        const winRate =
            total > 0
                ? (
                    wins /
                    total *
                    100
                ).toFixed(2)
                : 0;

        return {

            initialBalance:
                this.initialBalance,

            currentBalance:
                this.balance,

            totalTrades:
                total,

            wins,

            losses,

            winRate:
                `${winRate}%`
        };
    }
}