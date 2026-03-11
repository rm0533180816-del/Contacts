import { addContact, render } from './data.js';

const el = {
    form: document.querySelector('#contactForm'),
    phoneInput: document.querySelector('#userphone'),
    nameInput: document.querySelector('#username'),
    listContainer: document.querySelector('#contacts') 
};


el.phoneInput.addEventListener('keydown', (event) => {
    const allow = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '-'];
    const controlKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab', 'Delete'];

    if (!allow.includes(event.key) && !controlKeys.includes(event.key)) {
        event.preventDefault();
    }
});

el.form.addEventListener('submit', (event) => {
    event.preventDefault(); 
    const name = el.nameInput.value.trim();
    const phone = el.phoneInput.value.trim();

    if (name !== '' && phone !== '') { 
        console.log("Adding:", name, phone); 


        const newList = render(); 

        el.listContainer.replaceChildren(...newList);


        el.nameInput.value = '';
        el.phoneInput.value = '';
    }
});