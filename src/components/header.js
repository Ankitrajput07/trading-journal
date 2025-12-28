import { renderProfile } from './profile.js';

/**
 * Renders the global application header into a container.
 * @param {HTMLElement} containerElement - The element to append the header to.
 */
export function renderHeader(containerElement) {
  // Prevent duplicate headers
  if (containerElement.querySelector('.app-header')) return;

  const username = sessionStorage.getItem('tradeJournalUser') || 'T';
  const initials = username.substring(0, 2).toUpperCase();

  const headerHtml = `
    <header class="app-header">
      <div class="logo-area">
        <a href="/src/pages/home.html">Trade<span style="color: var(--color-profit)">Journal</span></a>
      </div>
      <nav class="nav-links">
        <a href="./home.html" class="nav-item">Dashboard</a>
        <a href="./history.html" class="nav-item">History</a>
        <a href="./analytics.html" class="nav-item">Analytics</a>
      </nav>
      <button class="mobile-menu-btn" aria-label="Toggle Menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
      <div class="user-area">
        <!-- Profile Trigger -->
        <div class="profile-trigger" style="width: 35px; height: 35px; background: var(--color-accent); border-radius: 50%; display: flex; justify-content: center; align-items: center; cursor: pointer; font-weight: bold; font-size: 0.9rem; color: white;">
            ${initials}
        </div>
      </div>
    </header>
  `;

  // Create a temporary container to extract the element
  const temp = document.createElement('div');
  temp.innerHTML = headerHtml;
  const headerElement = temp.firstElementChild;

  // Toggle Logic
  const mobileBtn = headerElement.querySelector('.mobile-menu-btn');
  const navLinks = headerElement.querySelector('.nav-links');
  const profileTrigger = headerElement.querySelector('.profile-trigger');

  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });

  // Profile Click Logic
  profileTrigger.addEventListener('click', () => {
    // 1. Render Profile (if not already there)
    renderProfile(document.body);

    // 2. Show Profile
    const overlay = document.getElementById('profileOverlay');
    if (overlay) {
      overlay.classList.add('active');

      // 3. Hide Header visually
      headerElement.style.opacity = '0';
      headerElement.style.pointerEvents = 'none';
    }
  });

  // Highlight active link simple logic
  const currentPath = window.location.pathname;
  const links = headerElement.querySelectorAll('.nav-item');
  links.forEach(link => {
    if (link.getAttribute('href') === currentPath || (currentPath === '/' && link.getAttribute('href').includes('home'))) {
      link.classList.add('active');
    }
  });

  if (containerElement) {
    containerElement.prepend(headerElement);
  }
}
