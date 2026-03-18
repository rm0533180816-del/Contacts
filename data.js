let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
let nextId = contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1;

const saveToStorage = () => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
};

export function addContact(name, phone) {
    const newContact = {
        id: nextId++,
        name: name,
        phone: phone
    };
    contacts.push(newContact);
    saveToStorage();
}

export function updateCategory(id, category) {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        contact.category = category;
        saveToStorage();
    }
}

export function clearAll() {
    contacts = [];
    localStorage.removeItem('contacts');
}

export function render() {

    const currentContacts = JSON.parse(localStorage.getItem('contacts')) || [];
    
    return currentContacts.map(contact => {
        const div = document.createElement('div');
        div.className = 'contact-item';

        const link = document.createElement('a');
        link.href = `contact-details.html?id=${contact.id}`;
        link.textContent = `${contact.name} - ${contact.phone}`;
        link.style.flexGrow = "1";

        const select = document.createElement('select');
        select.innerHTML = `
            <option value="">בחר קטגוריה</option>
            <option value="🏠">🏠 משפחה</option>
            <option value="❤️">❤️ חברים</option>
            <option value="💼">💼 עבודה</option>
        `; 

        if (contact.category) select.value = contact.category;

        select.addEventListener('change', () => {
            updateCategory(contact.id, select.value);
            console.log("מערך מעודכן:", currentContacts); 
        });

        div.appendChild(link);
        div.appendChild(select);
        return div;
    });
}