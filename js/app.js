import * as Storage from './storage.js';
import * as UI from './ui.js';

// State to track if we are editing a specific ID
let currentEditId = null;

const init = () => {
    const entries = Storage.getEntries();
    // Render in reverse order (newest first)
    entries.forEach(entry => UI.renderEntry(entry));

    const form = document.getElementById('guestbook-form');
    const list = document.getElementById('guest-list');

    // Form Submit Listener
    form.addEventListener('submit', handleFormSubmit);

    // List Action Listeners (Event Delegation)
    list.addEventListener('click', handleListActions);
};

const handleFormSubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    const learn = document.getElementById('learnInput').value.trim();

    if (!name || !learn) {
        alert("Please fill in both fields!");
        return;
    }

    if (currentEditId) {
        // Update Logic
        const updatedEntry = { id: currentEditId, name, learn };
        Storage.updateEntry(updatedEntry);
        UI.renderEntry(updatedEntry); // Re-render just this item
        currentEditId = null; // Reset state
    } else {
        // Create Logic
        const newEntry = Storage.saveEntry({ name, learn });
        UI.renderEntry(newEntry);
    }

    UI.clearForm();
};

const handleListActions = (e) => {
    // Find the closest list item parent
    const card = e.target.closest('.guest-entry');
    if (!card) return;
    
    const id = card.dataset.id;

    // Handle Delete
    if (e.target.classList.contains('delete-btn')) {
        if(confirm('Are you sure you want to delete this entry?')) {
            Storage.deleteEntry(id);
            UI.removeEntryFromDOM(id);
            
            // If we deleted the item we were currently editing, clear the form
            if (id === currentEditId) {
                currentEditId = null;
                UI.clearForm();
            }
        }
    }

    // Handle Edit
    if (e.target.classList.contains('edit-btn')) {
        const entries = Storage.getEntries();
        const entry = entries.find(e => e.id === id);
        
        if (entry) {
            currentEditId = id;
            UI.populateForm(entry.name, entry.learn);
            // Optional: scroll to top smoothly
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
};

init();