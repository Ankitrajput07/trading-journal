import { storage } from './storage.js';

export const journal = {
    /**
     * Get all entries.
     */
    getAllEntries: () => {
        return storage.getData();
    },

    /**
     * Get a specific entry by date.
     */
    getEntry: (date) => {
        const data = storage.getData();
        return data[date] || null;
    },

    /**
     * Save a single entry.
     * @param {Object} entry - The trade entry object
     * @returns {boolean} success
     */
    saveEntry: (entry) => {
        const data = storage.getData();
        data[entry.date] = entry;
        return storage.setData(data);
    },

    /**
     * Delete an entry.
     */
    deleteEntry: (date) => {
        const data = storage.getData();
        if (data[date]) {
            delete data[date];
            return storage.setData(data);
        }
        return false;
    },

    /**
     * Calculate stats for the dashboard.
     */
    calculateDashboardStats: () => {
        const data = storage.getData();
        const trades = Object.values(data);

        // Time helpers
        const now = new Date();
        const currentMonthPrefix = now.toISOString().slice(0, 7); // "YYYY-MM"

        // 1. Month Stats
        const monthTrades = trades.filter(t => t.date.startsWith(currentMonthPrefix));
        const monthPnL = monthTrades.reduce((sum, t) => sum + (Number(t.netPnL) || 0), 0);
        const tradingDays = monthTrades.length;

        // 2. Win Rate (All time or Month? User implied general context, let's do Month for dashboard consistency, or All Time? User said "Dashboard Stats" -> "Win Rate". Usually dashboards show overall or monthly. Let's do Monthly to match the P&L context, OR explicit All Time if requested. Prompt said "3. Win Rate ... Win day = netPnL > 0". Doesn't specify time range. Let's do Current Month to match P&L, but maybe All Time is better for "stats". Let's provide both or just Current Month for now as it sits next to Month PnL.)
        // Actually, distinct blocks usually imply specific contexts. "Month P&L" is specific. "Win Rate" might be general. Let's do current MONTH Win Rate to be safe and consistent with the "Flight Deck" concept.

        const wins = monthTrades.filter(t => t.netPnL > 0).length;
        const losses = monthTrades.filter(t => t.netPnL < 0).length;
        const totalForRate = wins + losses; // Exclude breakeven/0 trades from rate? Or include? Formula: winDays / totalDays. Total days usually includes breakeven.
        const winRate = tradingDays > 0 ? Math.round((wins / tradingDays) * 100) : 0;

        return {
            monthPnL,
            tradingDays,
            winRate,
            winCount: wins,
            lossCount: losses
        };
    }
};
