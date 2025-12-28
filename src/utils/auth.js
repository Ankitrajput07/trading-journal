const SESSION_KEY = 'tradeJournalSession';
const SALT = 'trade_journal_salt_v1'; // Simple client-side salt

export const auth = {
    /**
     * Hashes a password using SHA-256
     */
    hashPassword: async (password) => {
        const msgBuffer = new TextEncoder().encode(password + SALT);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    },

    /**
     * Sets the session flag (true/false)
     */
    login: () => {
        sessionStorage.setItem(SESSION_KEY, 'true');
    },

    logout: () => {
        sessionStorage.removeItem(SESSION_KEY);
        window.location.href = '../pages/index.html';
    },

    /**
     * Checks if user is authenticated. 
     * If not, redirects to login.
     * Call this at the top of protected pages.
     */
    checkAuth: () => {
        const isAuth = sessionStorage.getItem(SESSION_KEY) === 'true';
        if (!isAuth) {
            // Prevent redirect loop if already on index
            if (!window.location.pathname.includes('index.html')) {
                window.location.href = 'index.html'; // Assuming relative path works from peer pages
            }
            return false;
        }
        return true;
    }
};
