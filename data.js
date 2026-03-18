
let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

function save() {
    localStorage.setItem('myContacts', JSON.stringify(contacts));
}

export function updateCategory(id, newCategory) {
    const contact = contacts.find(c => c.id === id); 
    if (contact) {
        contact.category = newCategory;
        save(); 
    }
}

export function addContact(name, phone) {
    const newContact = {
        id: nextId++, 
        name: name,
        phone: phone
    };
    contacts.push(newContact);
}


export function render() {
    return contacts.map(contact => {
        const div = document.createElement('div');
        div.style.marginBottom = "10px";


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
            contact.category = select.value; 
            console.log("Updated Array:", contacts); 
        });

        div.textContent = `${contact.name} - ${contact.phone} `;
        div.appendChild(select);
        
        return div;
    });
}