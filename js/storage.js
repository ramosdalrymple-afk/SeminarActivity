// constants
const STORAGE_KEY = 'guestbook_entries';

/**
 * Retrieves all entries from local storage.
 * @returns {Array} Array of guest objects
 */
export const getEntries = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

/**
 * Saves a new entry to local storage.
 * @param {Object} entry - { name, learn }
 */
export const saveEntry = (entry) => {
    const entries = getEntries();
    entries.push(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};