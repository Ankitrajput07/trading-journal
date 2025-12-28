import { dateUtils } from '../../utils/dateUtils.js';

export function renderTradeForm(container) {
  const html = `
    <div class="trade-form-card" style="background: var(--bg-card); padding: var(--spacing-lg); border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: var(--spacing-lg);">
      <h3 style="margin-bottom: var(--spacing-md); color: var(--color-accent);">Add Daily Performance</h3>
      <form id="dailyEntryForm">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md); margin-bottom: var(--spacing-md);">
          <div>
             <label style="font-size: var(--text-xs); color: var(--text-muted); display: block; margin-bottom: 4px;">Date</label>
             <input type="date" name="date" value="${dateUtils.getTodayString()}" required style="width: 100%;">
          </div>
          <div>
             <label style="font-size: var(--text-xs); color: var(--text-muted); display: block; margin-bottom: 4px;">Total Trades</label>
             <input type="number" name="tradeCount" placeholder="e.g. 5" min="0" required style="width: 100%;">
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: var(--spacing-md); margin-bottom: var(--spacing-md);">
           <div>
             <label style="font-size: var(--text-xs); color: var(--text-muted); display: block; margin-bottom: 4px;">Gross Profit ($)</label>
             <input type="number" name="grossProfit" placeholder="0.00" step="0.01" min="0" required style="width: 100%; color: var(--color-profit);">
           </div>
           <div>
             <label style="font-size: var(--text-xs); color: var(--text-muted); display: block; margin-bottom: 4px;">Gross Loss ($)</label>
             <input type="number" name="grossLoss" placeholder="0.00" step="0.01" min="0" required style="width: 100%; color: var(--color-loss);">
           </div>
           <div>
             <label style="font-size: var(--text-xs); color: var(--text-muted); display: block; margin-bottom: 4px;">Fees/Comm ($)</label>
             <input type="number" name="brokerage" placeholder="0.00" step="0.01" min="0" required style="width: 100%; color: var(--text-secondary);">
           </div>
        </div>

        <div style="margin-bottom: var(--spacing-md);">
           <label style="font-size: var(--text-xs); color: var(--text-muted); display: block; margin-bottom: 4px;">Daily Notes</label>
           <textarea name="notes" placeholder="How was your psychology today?" rows="3" style="width: 100%; resize: vertical;"></textarea>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div id="predictedPnL" style="font-weight: 700; font-size: var(--text-lg); color: var(--text-secondary);">
            Net: $0.00
          </div>
          <button type="submit" style="background: var(--color-accent); color: white; padding: var(--spacing-sm) var(--spacing-lg); border-radius: var(--radius-sm); font-weight: 600;">
            Save Entry
          </button>
        </div>
      </form>
    </div>
  `;

  // Helper to update live P&L preview
  const updatePreview = (form) => {
    const profit = parseFloat(form.grossProfit.value) || 0;
    const loss = parseFloat(form.grossLoss.value) || 0;
    const fees = parseFloat(form.brokerage.value) || 0;
    const net = profit - loss - fees;

    const displayEl = container.querySelector('#predictedPnL');
    if (displayEl) {
      displayEl.textContent = `Net: $${net.toFixed(2)}`;
      displayEl.style.color = net > 0 ? 'var(--color-profit)' : (net < 0 ? 'var(--color-loss)' : 'var(--text-secondary)');
    }
  };

  container.innerHTML = html;

  // Add listeners
  const form = container.querySelector('#dailyEntryForm');
  form.addEventListener('input', () => updatePreview(form));
}
