const listElement = document.getElementById('guest-list');
const submitBtn = document.querySelector('button[type="submit"]');

export const renderEntry = ({ id, name, learn }) => {
    // If updating an existing UI element, remove it first to re-render clean
    const existingElement = document.querySelector(`li[data-id="${id}"]`);
    if (existingElement) existingElement.remove();

    const li = document.createElement('li');
    li.className = 'guest-entry';
    li.dataset.id = id; // Critical for linking UI to Data
    
    // We used simple unicode icons for buttons to keep it lightweight
    li.innerHTML = `
        <div class="guest-content">
            <div class="guest-header">
                <strong>${escapeHtml(name)}</strong>
                <div class="actions">
                    <button class="btn-icon edit-btn" title="Edit">✎</button>
                    <button class="btn-icon delete-btn" title="Delete">✕</button>
                </div>
            </div>
            <span>${escapeHtml(learn)}</span>
        </div>
    `;
    
    // Prepend to list so newest is always top
    listElement.prepend(li);
};

export const removeEntryFromDOM = (id) => {
    const el = document.querySelector(`li[data-id="${id}"]`);
    if (el) {
        // Add a fade-out animation before removing
        el.style.opacity = '0';
        el.style.transform = 'scale(0.9)';
        setTimeout(() => el.remove(), 300);
    }
};

export const populateForm = (name, learn) => {
    document.getElementById('nameInput').value = name;
    document.getElementById('learnInput').value = learn;
    setSubmitMode(true);
};

export const clearForm = () => {
    document.getElementById('nameInput').value = '';
    document.getElementById('learnInput').value = '';
    setSubmitMode(false);
};

// Toggle button state between "Sign Guestbook" and "Update Entry"
const setSubmitMode = (isEditing) => {
    submitBtn.textContent = isEditing ? 'Update Entry' : 'Sign Guestbook';
    submitBtn.dataset.mode = isEditing ? 'edit' : 'create';
};

const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};