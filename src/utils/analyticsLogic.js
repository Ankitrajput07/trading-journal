import { journal } from '../utils/journal.js';

export const analytics = {
    /**
     * Aggregate daily data into monthly stats for a specific year.
     * @param {number} year 
     */
    getYearlyStats: (year) => {
        const allData = journal.getAllEntries();
        const trades = Object.values(allData);

        // Initialize months (0-11)
        const monthlyStats = Array(12).fill(null).map(() => ({
            netPnL: 0,
            profit: 0,
            loss: 0,
            winCount: 0,
            lossCount: 0,
            tradeCount: 0
        }));

        let cumulativePnL = 0;
        const cumulativeData = Array(12).fill(0);

        trades.forEach(trade => {
            const date = new Date(trade.date);
            if (date.getFullYear() === year) {
                const month = date.getMonth();
                const pnl = Number(trade.netPnL) || 0;

                monthlyStats[month].netPnL += pnl;
                monthlyStats[month].tradeCount += 1;

                if (pnl > 0) {
                    monthlyStats[month].profit += pnl;
                    monthlyStats[month].winCount += 1;
                } else if (pnl < 0) {
                    monthlyStats[month].loss += Math.abs(pnl); // Store positive magnitude
                    monthlyStats[month].lossCount += 1;
                }
            }
        });

        // Calculate Cumulative (running total of monthly net)
        monthlyStats.forEach((stat, index) => {
            cumulativePnL += stat.netPnL;
            cumulativeData[index] = cumulativePnL;
        });

        // Totals for the year (for Pie Chart)
        const yearTotals = monthlyStats.reduce((acc, curr) => ({
            winCount: acc.winCount + curr.winCount,
            lossCount: acc.lossCount + curr.lossCount
        }), { winCount: 0, lossCount: 0 });

        return {
            monthlyStats,
            cumulativeData,
            yearTotals
        };
    },

    /**
     * Get list of available years from data.
     */
    getAvailableYears: () => {
        const allData = journal.getAllEntries();
        const years = new Set();
        Object.values(allData).forEach(t => years.add(new Date(t.date).getFullYear()));

        // Ensure current year exists even if empty
        const currentYear = new Date().getFullYear();
        if (years.size === 0) return [currentYear];

        return Array.from(years).sort((a, b) => b - a); // Descending
    }
};
