
let contacts = [];
let nextId = 1;


export function addContact(name, phone) {
    const newContact = {
        id: nextId++, 
        name: name,
        phone: phone
    };
    contacts.push(newContact);
}


export function render() {
    const list = contacts.map(contact => {
        const div = document.createElement('div');
        div.textContent = `שם: ${contact.name} | טלפון: ${contact.phone}`;
        return div;
    });
    
    return list;
}