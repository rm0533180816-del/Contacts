const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get('id'));

const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
const contact = contacts.find(c => c.id === id);

if (contact) {
    document.querySelector('#contactName').textContent = contact.name;
    document.querySelector('#contactPhone').textContent = `טלפון: ${contact.phone}`; 
    document.querySelector('#contactCategory').textContent = `קטגוריה: ${contact.category || 'לא הוגדרה'}`; 
}