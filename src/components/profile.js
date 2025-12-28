import { storage } from '../utils/storage.js';



export function renderProfile(container) {
    let overlay = document.getElementById('profileOverlay');

    // Get User Data
    const username = sessionStorage.getItem('tradeJournalUser') || 'Trader';
    const initials = username.substring(0, 2).toUpperCase();

    // Calculate Stats (Fresh every time)
    const allData = storage.getData();
    let totalProfit = 0;
    let totalLoss = 0;

    Object.values(allData).forEach(day => {
        // PREFER GROSS if available (More accurate "Total Profit" vs "Total Loss")
        if (day.grossProfit !== undefined && day.grossLoss !== undefined) {
            totalProfit += parseFloat(day.grossProfit) || 0;
            totalLoss += parseFloat(day.grossLoss) || 0;
        }
        // FALLBACK to Net PnL (Simple aggregation)
        else if (day.netPnL !== undefined) {
            const pnl = parseFloat(day.netPnL);
            if (pnl > 0) totalProfit += pnl;
            else totalLoss += Math.abs(pnl);
        }
        // LEGACY structure support
        else if (day.trades && Array.isArray(day.trades)) {
            day.trades.forEach(trade => {
                const pnl = parseFloat(trade.pnl) || 0;
                if (pnl > 0) totalProfit += pnl;
                else totalLoss += Math.abs(pnl);
            });
        }
    });

    const profitStr = `+$${totalProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const lossStr = `-$${totalLoss.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    // Create if not exists
    if (!overlay) {
        const profileHtml = `
            <div class="profile-overlay" id="profileOverlay">
                <div class="profile-card">
                    <div class="profile-avatar" title="Upload Photo (Coming Soon)">
                        ${initials}
                    </div>
                    <h2 class="profile-name">${username}</h2>

                    <div class="profile-stats-grid">
                        <div class="stat-box">
                            <span class="stat-label">Total Profit</span>
                            <span class="stat-value profit" id="profileProfit">${profitStr}</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-label">Total Loss</span>
                            <span class="stat-value loss" id="profileLoss">${lossStr}</span>
                        </div>
                    </div>

                    <div class="profile-actions">
                        <button class="profile-btn profile-btn-secondary" id="profileSettingsBtn">
                            Settings
                        </button>
                        <button class="profile-btn profile-btn-primary" id="profileHomeBtn">
                            Home
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Append to body (it's an overlay)
        document.body.insertAdjacentHTML('beforeend', profileHtml);
        overlay = document.getElementById('profileOverlay');

        // Event Listeners (Attach once)
        const homeBtn = document.getElementById('profileHomeBtn');
        const settingsBtn = document.getElementById('profileSettingsBtn');

        const closeProfile = () => {
            overlay.classList.remove('active');
            // Show header
            const header = document.querySelector('.app-header');
            if (header) {
                header.style.opacity = '1';
                header.style.pointerEvents = 'all';
            }
        };

        homeBtn.addEventListener('click', closeProfile);
        settingsBtn.addEventListener('click', () => {
            window.location.href = './settings.html';
        });

    } else {
        // Update Stats ONLY
        document.getElementById('profileProfit').textContent = profitStr;
        document.getElementById('profileLoss').textContent = lossStr;
        // Update Name if changed (unlikely in session but good practice)
        overlay.querySelector('.profile-name').textContent = username;
        overlay.querySelector('.profile-avatar').textContent = initials;
    }
}
