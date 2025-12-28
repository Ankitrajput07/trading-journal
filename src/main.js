import { renderHeader } from './components/header.js';
import { storage } from './utils/storage.js';

// Initialize App
const initApp = () => {
    const appContainer = document.querySelector('.app-container');

    // Header is now handled by common.js for protected pages
    // if (appContainer) {
    //     renderHeader(appContainer);
    // }

    // Init storage if needed
    // storage.init({ userPreferences: { theme: 'dark' }, trades: {} });

    console.log('TradeJournal System Loaded');
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
