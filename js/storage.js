const STORAGE_KEY = 'guestbook_entries';

// Helper to generate unique IDs
const generateId = () => '_' + Math.random().toString(36).substr(2, 9);

export const getEntries = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveEntry = (entry) => {
    const entries = getEntries();
    // Add a unique ID and timestamp
    const newEntry = { ...entry, id: generateId(), timestamp: Date.now() };
    entries.push(newEntry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return newEntry; // Return so UI can use the ID
};

export const deleteEntry = (id) => {
    let entries = getEntries();
    entries = entries.filter(entry => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};

export const updateEntry = (updatedEntry) => {
    let entries = getEntries();
    const index = entries.findIndex(e => e.id === updatedEntry.id);
    if (index !== -1) {
        entries[index] = { ...entries[index], ...updatedEntry };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    }
};