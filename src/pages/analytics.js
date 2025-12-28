import '../utils/common.js'; // Auth & Header
import { analytics } from '../utils/analyticsLogic.js';

let monthlyChartInstance = null;
let cumulativeChartInstance = null;
let winLossChartInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    const yearSelect = document.getElementById('yearSelect');

    // 1. Populate Years
    const years = analytics.getAvailableYears();
    years.forEach(year => {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    });

    // 2. Initial Render
    updateCharts(yearSelect.value);

    // 3. Listener
    yearSelect.addEventListener('change', (e) => {
        updateCharts(e.target.value);
    });
});

function updateCharts(year) {
    const stats = analytics.getYearlyStats(parseInt(year));

    renderMonthlyChart(stats.monthlyStats);
    renderCumulativeChart(stats.cumulativeData);
    renderWinLossChart(stats.yearTotals);
}

function renderMonthlyChart(monthlyStats) {
    const ctx = document.getElementById('monthlyBarChart').getContext('2d');
    const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const data = monthlyStats.map(s => s.netPnL);
    const colors = data.map(val => val >= 0 ? '#22c55e' : '#ef4444');

    if (monthlyChartInstance) monthlyChartInstance.destroy();

    monthlyChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Net P&L',
                data: data,
                backgroundColor: colors,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    grid: { color: '#2e3440' },
                    ticks: { color: '#a1a1aa' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#a1a1aa' }
                }
            }
        }
    });
}

function renderCumulativeChart(cumulativeData) {
    const ctx = document.getElementById('cumulativeLineChart').getContext('2d');
    const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]; // Simplification: assume data aligns with month end

    if (cumulativeChartInstance) cumulativeChartInstance.destroy();

    cumulativeChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Equity Curve',
                data: cumulativeData,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    grid: { color: '#2e3440' },
                    ticks: { color: '#a1a1aa' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#a1a1aa' }
                }
            }
        }
    });
}

function renderWinLossChart(yearTotals) {
    const ctx = document.getElementById('winLossPieChart').getContext('2d');

    if (winLossChartInstance) winLossChartInstance.destroy();

    // Prevent chart failure if no data
    if (yearTotals.winCount === 0 && yearTotals.lossCount === 0) {
        // Maybe render empty state? For now let chart.js handle it (it will show empty)
    }

    winLossChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Win', 'Loss'],
            datasets: [{
                data: [yearTotals.winCount, yearTotals.lossCount],
                backgroundColor: ['#22c55e', '#ef4444'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#a1a1aa' }
                }
            }
        }
    });
}
