export function renderStatsWidget(container, data) {
  const trades = Object.values(data.trades || {});

  // 1. Month P&L
  const currentMonthStart = new Date().toISOString().slice(0, 7); // YYYY-MM
  const monthTrades = trades.filter(t => t.date.startsWith(currentMonthStart));
  const monthPnL = monthTrades.reduce((acc, t) => acc + (Number(t.netPnL) || 0), 0);

  // 2. Win Rate (Current Month to stay consistent with P&L Card, or All Time?)
  // Let's do All Time for streaks context? Or keep it Month. 
  // User asked for "Streak Tracking". Streak is continuous, so it might span months.
  // We need to sort trades by date to calc streak.
  const sortedTrades = trades.sort((a, b) => new Date(a.date) - new Date(b.date));

  let currentStreak = 0;
  let streakType = 'neutral'; // 'win' or 'loss'

  if (sortedTrades.length > 0) {
    // Calculate Streak from the end (most recent)
    const lastTrade = sortedTrades[sortedTrades.length - 1];
    const lastPnL = Number(lastTrade.netPnL);

    if (lastPnL !== 0) {
      streakType = lastPnL > 0 ? 'win' : 'loss';
      currentStreak = 1;

      // Look backward
      for (let i = sortedTrades.length - 2; i >= 0; i--) {
        const pnl = Number(sortedTrades[i].netPnL);
        if (streakType === 'win' && pnl > 0) currentStreak++;
        else if (streakType === 'loss' && pnl < 0) currentStreak++;
        else break;
      }
    }
  }

  // Win Rate (Month)
  const winningDays = monthTrades.filter(t => t.netPnL > 0).length;
  const losingDays = monthTrades.filter(t => t.netPnL < 0).length;
  const totalDays = winningDays + losingDays;
  const winRate = totalDays > 0 ? Math.round((winningDays / totalDays) * 100) : 0;

  const html = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-md); margin-bottom: var(--spacing-lg);">
        <!-- Month P&L -->
        <div style="background: var(--bg-card); padding: var(--spacing-lg); border-radius: var(--radius-md); border: 1px solid var(--border-color); position: relative; overflow: hidden;">
          <h3 style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Month P&L</h3>
          <p style="font-size: var(--text-2xl); font-weight: 700; color: ${monthPnL >= 0 ? 'var(--color-profit)' : 'var(--color-loss)'}; text-shadow: 0 0 20px ${monthPnL >= 0 ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)'};">
            ${monthPnL >= 0 ? '+' : ''}$${monthPnL.toFixed(2)}
          </p>
        </div>
        
        <!-- Win Rate & Streak -->
        <div style="background: var(--bg-card); padding: var(--spacing-lg); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
           <div style="display:flex; justify-content:space-between; align-items: flex-start;">
             <div>
                <h3 style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Win Rate</h3>
                <p style="font-size: var(--text-2xl); font-weight: 700; color: var(--text-primary)">
                    ${winRate}%
                </p>
             </div>
             <div style="text-align: right;">
                 <h3 style="font-size: var(--text-xs); color: var(--text-muted); margin-bottom: 4px;">Current Streak</h3>
                 <span style="display: inline-block; padding: 2px 8px; border-radius: var(--radius-full); font-size: var(--text-xs); font-weight: 600; background: ${streakType === 'win' ? 'rgba(34, 197, 94, 0.1)' : (streakType === 'loss' ? 'rgba(239, 68, 68, 0.1)' : 'var(--bg-input)')}; color: ${streakType === 'win' ? 'var(--color-profit)' : (streakType === 'loss' ? 'var(--color-loss)' : 'var(--text-secondary)')}; border: 1px solid ${streakType === 'win' ? 'rgba(34, 197, 94, 0.2)' : (streakType === 'loss' ? 'rgba(239, 68, 68, 0.2)' : 'var(--border-color)')}">
                    ${currentStreak > 0 ? (streakType === 'win' ? 'Winning' : 'Losing') : 'Neutral'} 🔥 ${currentStreak}
                 </span>
             </div>
           </div>
        </div>

        <!-- Trading Days -->
        <div style="background: var(--bg-card); padding: var(--spacing-lg); border-radius: var(--radius-md); border: 1px solid var(--border-color);">
           <h3 style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Trading Days</h3>
           <p style="font-size: var(--text-2xl); font-weight: 700; color: var(--text-primary)">
             ${trades.length}
           </p>
        </div>
      </div>
  `;

  container.innerHTML = html;
}
