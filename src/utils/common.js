import { auth } from './auth.js';
import { renderHeader } from '../components/header.js';

// 1. Check Auth (Redirect immediately if false)
auth.checkAuth();

// 2. Render Header (Common Logic)
document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.querySelector('.app-container');
    if (appContainer) renderHeader(appContainer);
});
