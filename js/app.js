import * as Storage from './storage.js';
import * as UI from './ui.js';

// Initialize Application
const init = () => {
    // 1. Load existing data
    const existingEntries = Storage.getEntries();
    existingEntries.forEach(entry => UI.renderEntry(entry));

    // 2. Setup Event Listeners
    const form = document.getElementById('guestbook-form');
    form.addEventListener('submit', handleFormSubmit);
};

// Handle Form Submission
const handleFormSubmit = (e) => {
    e.preventDefault(); // Prevent page reload

    const nameInput = document.getElementById('nameInput');
    const learnInput = document.getElementById('learnInput');
    
    const name = nameInput.value.trim();
    const learn = learnInput.value.trim();

    // Validation
    if (!name || !learn) {
        alert("Please fill in both fields!");
        return;
    }

    const newEntry = { name, learn };

    // Update Data Layer
    Storage.saveEntry(newEntry);

    // Update UI Layer
    UI.renderEntry(newEntry);
    UI.clearForm();
};

// Start the app
init();