// Selectors
const listElement = document.getElementById('guest-list');
const nameInput = document.getElementById('nameInput');
const learnInput = document.getElementById('learnInput');

/**
 * Creates HTML for a single entry and appends it to the list.
 * @param {Object} entry 
 */
export const renderEntry = ({ name, learn }) => {
    const li = document.createElement('li');
    li.className = 'guest-entry';
    
    // Using semantic HTML structure
    li.innerHTML = `
        <div class="guest-info">
            <strong>${escapeHtml(name)}</strong>
            <span>${escapeHtml(learn)}</span>
        </div>
    `;
    
    listElement.appendChild(li);
};

/**
 * Clears the form inputs.
 */
export const clearForm = () => {
    nameInput.value = '';
    learnInput.value = '';
};

/**
 * Basic XSS prevention helper
 */
const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};