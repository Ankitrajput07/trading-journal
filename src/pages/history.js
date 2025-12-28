import '../utils/common.js'; // Auth & Header
import { renderCalendar } from '../components/widgets/calendarWidget.js';

document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.querySelector('.main-content');

    // Create Container
    const calendarContainer = document.createElement('div');
    calendarContainer.className = 'calendar-container';

    // Clear placeholder
    const placeholderText = mainContent.querySelector('p');
    if (placeholderText) placeholderText.remove();

    mainContent.appendChild(calendarContainer);

    // Initial Render (Current Month)
    const now = new Date();
    renderCalendar(calendarContainer, now.getFullYear(), now.getMonth());
});
