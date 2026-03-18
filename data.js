export function render() {

    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];

    return contacts.map(contact => {
        const div = document.createElement('div');
        div.style.marginBottom = "10px";

        const link = document.createElement('a');
        link.href = `contact-details.html?id=${contact.id}`;
        link.textContent = `${contact.name} - ${contact.phone} `;
        link.style.textDecoration = "none";
        link.style.color = "inherit";

        const select = document.createElement('select');
        select.innerHTML = `
            <option value="">בחר קטגוריה</option>
            <option value="🏠">🏠 משפחה</option>
            <option value="❤️">❤️ חברים</option>
            <option value="💼">💼 עבודה</option>
        `;

        if (contact.category) {
            select.value = contact.category;
        }

        select.addEventListener('change', () => {
            updateCategory(contact.id, select.value);
        });

        div.appendChild(link);
        div.appendChild(select);
        
        return div;
    });
}

function updateCategory(id, category) {
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    const index = contacts.findIndex(c => c.id === id);
    if (index !== -1) {
        contacts[index].category = category;
        localStorage.setItem('contacts', JSON.stringify(contacts));
    }
}