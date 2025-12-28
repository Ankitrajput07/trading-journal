import '../utils/common.js'; // Auth & Header
import { journal } from '../utils/journal.js';
import { renderTradeForm } from '../components/widgets/tradeForm.js';
import { renderStatsWidget } from '../components/widgets/statsWidget.js';

console.log('home.js executing');

const init = () => {
    const mainContent = document.querySelector('.main-content');

    // 1. Setup Containers
    const statsContainer = document.createElement('section');
    statsContainer.id = 'stats-widget-area';

    const formContainer = document.createElement('section');
    formContainer.id = 'entry-form-area';

    const contentGrid = mainContent.querySelector('div[style*="grid"]');
    if (contentGrid) contentGrid.remove(); // Clean placeholder

    mainContent.appendChild(statsContainer);
    mainContent.appendChild(formContainer);

    // 2. Refresh UI Helper
    const refreshDashboard = () => {
        try {
            // Recalculate stats using logic module
            const stats = journal.calculateDashboardStats();

            const rawData = journal.getAllEntries();
            // Wrapper to satisfy the existing widget expectation if it expects data.trades
            const adapterData = { trades: rawData };
            renderStatsWidget(statsContainer, adapterData);
        } catch (error) {
            console.error("Failed to refresh dashboard:", error);
            statsContainer.innerHTML = `<p style="color: red; padding: 20px;">Error loading dashboard data. Check console.</p>`;
        }
    };

    // 3. Render Initial State
    renderTradeForm(formContainer);
    refreshDashboard();

    // 4. Handle Form Submission
    const form = formContainer.querySelector('form');
    if (form) { // Guard in case render logic fails
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const date = formData.get('date');

            // Check overwrite
            if (journal.getEntry(date)) {
                if (!confirm(`Entry for ${date} already exists. Overwrite?`)) {
                    return;
                }
            }

            // Parse & Validate
            const grossProfit = parseFloat(formData.get('grossProfit')) || 0;
            const grossLoss = parseFloat(formData.get('grossLoss')) || 0;
            const brokerage = parseFloat(formData.get('brokerage')) || 0;

            const newEntry = {
                date: date,
                tradeCount: parseInt(formData.get('tradeCount')) || 0,
                grossProfit: grossProfit,
                grossLoss: grossLoss,
                fees: brokerage, // User requested "fees" in data model, widget calls it "brokerage" in form name.
                // Note: I will map form 'brokerage' to model 'fees' 
                netPnL: grossProfit - grossLoss - brokerage,
                notes: formData.get('notes')
            };

            // Save
            const saveBtn = form.querySelector('button[type="submit"]');
            const originalText = saveBtn.textContent;
            saveBtn.disabled = true;
            saveBtn.textContent = 'Saving...';

            setTimeout(() => { // Artifical delay for UX feel or just async simulation
                if (journal.saveEntry(newEntry)) {
                    alert('Entry Saved Successfully');
                    // Reset form logic
                    form.reset();
                    // Restore date to today (or keep selected?)
                    // Usually traders log multiple days, but default to today is safe.
                    form.querySelector('[name="date"]').value = new Date().toISOString().split('T')[0];

                    // Update Dashboard
                    refreshDashboard();
                } else {
                    alert('Failed to save entry.');
                }
                saveBtn.disabled = false;
                saveBtn.textContent = originalText;
            }, 300);
        });
    }
};

// Execute Init
console.log('home.js loaded');
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
