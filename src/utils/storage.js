const APP_KEY = 'tradeJournalData';

export const storage = {
    /**
     * Get the entire data object (Map of trades).
     * Returns: { "YYYY-MM-DD": { ... }, ... }
     */
    getData: () => {
        try {
            const data = localStorage.getItem(APP_KEY);
            return data ? JSON.parse(data) : {};
        } catch (e) {
            console.error('Error reading from storage', e);
            return {};
        }
    },

    /**
     * Save the entire data object.
     */
    setData: (data) => {
        try {
            localStorage.setItem(APP_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Error saving to storage', e);
            return false;
        }
    },

    /**
     * Check if a date key exists
     */
    hasEntry: (dateKey) => {
        const data = storage.getData();
        return !!data[dateKey];
    }
};
