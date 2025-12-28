export const dateUtils = {
    /**
     * format: YYYY-MM-DD
     */
    getTodayString: () => {
        return new Date().toISOString().split('T')[0];
    },

    /**
     * display: "Mon, May 20"
     */
    formatFriendly: (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
    }
};
