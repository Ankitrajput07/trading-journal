import { storage } from './storage.js';

export const dummyGenerator = {
    /**
     * Generates realistic dummy data from Jan 1 of current year to Today.
     * Target Net P&L: ~$73,239
     */
    seedDummyData: () => {
        // 1. Confirm
        if (!confirm("This will OVERWRITE existing data with DUMMY DEMO DATA for testing. Continue?")) {
            return false;
        }

        const TARGET_TOTAL = 73239;
        const now = new Date();
        const currentYear = now.getFullYear();
        const startDate = new Date(currentYear, 0, 1); // Jan 1
        const endDate = now;

        const entries = {};
        let tempTotal = 0;
        const dayEntries = [];

        // 2. Generate Base Random Data
        let currentDate = new Date(startDate);
        let streakValue = 0; // Positive for win streak, negative for loss streak

        while (currentDate <= endDate) {
            const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
            const skipChance = isWeekend ? 0.9 : 0.1; // 90% skip weekends, 10% skip weekdays

            if (Math.random() > skipChance) {
                // Trade Day
                const dateKey = currentDate.toISOString().split('T')[0];

                // Streak Logic: simple momentum
                let winProb = 0.55; // Base 55% win rate
                if (streakValue > 0) winProb += 0.1; // Momentum
                if (streakValue < 0) winProb -= 0.1; // Fear

                const isWin = Math.random() < winProb;

                if (isWin) {
                    streakValue = streakValue >= 0 ? streakValue + 1 : 1;
                } else {
                    streakValue = streakValue <= 0 ? streakValue - 1 : -1;
                }

                // Generate Values
                // Win days: High Profit, Low Loss
                // Loss days: Low Profit, High Loss
                let grossProfit, grossLoss;

                if (isWin) {
                    grossProfit = rand(500, 3000);
                    grossLoss = rand(0, 800);
                } else {
                    grossProfit = rand(0, 500);
                    grossLoss = rand(500, 2000);
                }

                const trades = rand(1, 8);
                const fees = trades * rand(2, 5); // $2-5 per trade
                const net = grossProfit - grossLoss - fees;

                const note = generatePsychNote(isWin, streakValue);

                const entry = {
                    date: dateKey,
                    tradeCount: trades,
                    grossProfit: grossProfit,
                    grossLoss: grossLoss,
                    fees: fees,
                    netPnL: net,
                    notes: note
                };

                entries[dateKey] = entry;
                dayEntries.push(entry);
                tempTotal += net;
            }

            // Next Day
            currentDate.setDate(currentDate.getDate() + 1);
        }

        // 3. Scale to Target
        // We want total to be ~73,239
        // Factor = Target / Current
        // But we need to scale components (Profit/Loss), not just Net, to keep math valid.

        // We can't just multiply everything because fees might look weird or losses might disappear.
        // Let's scale 'Magnitude' of PnL? 
        // Easier: Scale Gross Profit and Gross Loss by the same ratio.

        const scaleRatio = TARGET_TOTAL / tempTotal;

        // Safety check: if tempTotal is near 0 or negative (unlikely with 55% win rate but possible), 
        // we might need a backup plan. But for demo, let's assume positive.

        dayEntries.forEach(e => {
            // Apply scale
            e.grossProfit = Math.round(e.grossProfit * scaleRatio);
            e.grossLoss = Math.round(e.grossLoss * scaleRatio);
            // Recalc Net
            e.netPnL = e.grossProfit - e.grossLoss - e.fees;

            // Update main object
            entries[e.date] = e;
        });

        // 4. Save
        storage.setData(entries);
        return true;
    }
};

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generatePsychNote(isWin, streak) {
    const wins = [
        "Good flow today.", "Followed plan perfectly.", "Patience paid off.",
        "Caught the morning move.", "Nice trend continuation.", "Feeling confident."
    ];
    const losses = [
        "Entries were too early.", "Hesitated on exit.", "Market was choppy.",
        "Overtraded slightly.", "Need to respect stops.", "Emotionally drained."
    ];

    if (isWin) {
        if (streak > 3) return "On fire! Huge momentum.";
        return wins[rand(0, wins.length - 1)];
    } else {
        if (streak < -2) return "Rough patch. Taking a break.";
        return losses[rand(0, losses.length - 1)];
    }
}
