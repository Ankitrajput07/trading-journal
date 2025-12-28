import { journal } from '../../utils/journal.js';

export function renderCalendar(container, year, month) {
    // 1. Setup Data & Dates
    const data = journal.getAllEntries();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay(); // 0 = Sun

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    // 2. Render Header
    const html = `
    <div class="calendar-header">
      <h2 style="font-size: var(--text-xl);">${monthNames[month]} ${year}</h2>
      <div class="calendar-controls">
        <button id="prevMonth" style="background: var(--bg-hover); padding: 5px 10px; border-radius: var(--radius-sm);">&lt;</button>
        <button id="nextMonth" style="background: var(--bg-hover); padding: 5px 10px; border-radius: var(--radius-sm);">&gt;</button>
      </div>
    </div>
    
    <div class="calendar-grid">
      <!-- Day Names -->
      <div class="day-name">Sun</div>
      <div class="day-name">Mon</div>
      <div class="day-name">Tue</div>
      <div class="day-name">Wed</div>
      <div class="day-name">Thu</div>
      <div class="day-name">Fri</div>
      <div class="day-name">Sat</div>

      <!-- Days Grid -->
      ${generateDaysGrid(year, month, daysInMonth, startingDayOfWeek, data)}
    </div>

    <!-- Modal Container (Hidden by default) -->
    <div id="dayDetailModal" class="modal-overlay">
      <div class="modal-content">
        <div style="display:flex; justify-content:space-between; margin-bottom: var(--spacing-lg);">
           <h3 id="modalDate" style="color: var(--text-primary);">Date</h3>
           <button id="closeModal" style="color: var(--text-secondary);">&times;</button>
        </div>
        <div id="modalBody"></div>
      </div>
    </div>
  `;

    container.innerHTML = html;

    // 3. Attach Listeners
    attachEvents(container, year, month);
}

function generateDaysGrid(year, month, daysInMonth, startDay, data) {
    let gridHtml = '';

    // Empty cells for days before start of month
    for (let i = 0; i < startDay; i++) {
        gridHtml += `<div class="calendar-day empty"></div>`;
    }

    // Actual days
    for (let d = 1; d <= daysInMonth; d++) {
        const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const entry = data[dateKey];

        let classes = 'calendar-day';
        let content = `<span style="position: absolute; top: 4px; left: 4px;">${d}</span>`;

        if (entry) {
            if (entry.netPnL > 0) classes += ' day-profit';
            else if (entry.netPnL < 0) classes += ' day-loss';
            else classes += ' day-breakeven';

            content += `<div class="pnl-label">${entry.netPnL >= 0 ? '+' : ''}${Math.round(entry.netPnL)}</div>`;
        }

        gridHtml += `<div class="${classes}" data-date="${dateKey}">${content}</div>`;
    }

    return gridHtml;
}

function attachEvents(container, year, month) {
    // Navigation
    container.querySelector('#prevMonth').addEventListener('click', () => {
        const newDate = new Date(year, month - 1, 1);
        renderCalendar(container, newDate.getFullYear(), newDate.getMonth());
    });

    container.querySelector('#nextMonth').addEventListener('click', () => {
        const newDate = new Date(year, month + 1, 1);
        renderCalendar(container, newDate.getFullYear(), newDate.getMonth());
    });

    // Modal Handling
    const modal = container.querySelector('#dayDetailModal');
    const modalDate = container.querySelector('#modalDate');
    const modalBody = container.querySelector('#modalBody');
    const closeModal = container.querySelector('#closeModal');

    const hideModal = () => {
        modal.classList.remove('open');
    };

    closeModal.addEventListener('click', hideModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) hideModal();
    });

    // Day Clicks
    const days = container.querySelectorAll('.calendar-day[data-date]');
    days.forEach(day => {
        day.addEventListener('click', () => {
            const dateKey = day.dataset.date;
            const entry = journal.getEntry(dateKey);

            if (entry) {
                modalDate.textContent = new Date(dateKey + 'T12:00:00').toDateString(); // Safe parse
                const colorClass = entry.netPnL >= 0 ? 'var(--color-profit)' : 'var(--color-loss)';

                modalBody.innerHTML = `
          <div style="display:grid; gap: var(--spacing-sm);">
            <div style="display:flex; justify-content:space-between;">
              <span style="color:var(--text-secondary)">Net P&L</span>
              <span style="font-weight:700; color: ${colorClass}; font-size: var(--text-xl);">
                ${entry.netPnL >= 0 ? '+' : ''}$${entry.netPnL.toFixed(2)}
              </span>
            </div>
            <hr style="border-color: var(--border-color); margin: 8px 0;">
            <div style="display:flex; justify-content:space-between;">
              <span style="color:var(--text-secondary)">Trades</span>
              <span>${entry.tradeCount}</span>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:var(--text-secondary)">Gross Profit</span>
              <span style="color:var(--color-profit)">$${Number(entry.grossProfit).toFixed(2)}</span>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:var(--text-secondary)">Gross Loss</span>
              <span style="color:var(--color-loss)">$${Number(entry.grossLoss).toFixed(2)}</span>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:var(--text-secondary)">Fees</span>
              <span style="color:var(--text-muted)">$${Number(entry.fees).toFixed(2)}</span>
            </div>
            <div style="margin-top: var(--spacing-md); background: var(--bg-input); padding: var(--spacing-sm); border-radius: var(--radius-sm);">
              <p style="font-size: var(--text-xs); color: var(--text-muted); margin-bottom:4px;">NOTES</p>
              <p style="white-space: pre-wrap;">${entry.notes || 'No notes.'}</p>
            </div>
          </div>
        `;
                modal.classList.add('open');
            }
        });
    });
}
