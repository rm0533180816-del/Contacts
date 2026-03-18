import { addContact, render, clearAll } from './data.js';

const el = {
    form: document.querySelector('#contactForm'),
    phoneInput: document.querySelector('#userphone'),
    nameInput: document.querySelector('#username'),
    listContainer: document.querySelector('#contacts'),
    btnStore: {
        print: document.querySelector('#btnPrint'),
        clear: document.querySelector('#btnClearAll'),
        close: document.querySelector('#btnCloseSite')
    }
};

const refreshList = () => {
    el.listContainer.replaceChildren(...render());
};
refreshList();

el.phoneInput.addEventListener('keydown', (e) => {
    const allowed = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '-', 'Backspace', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (!allowed.includes(e.key)) e.preventDefault();
});

el.form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = el.nameInput.value.trim();
    const phone = el.phoneInput.value.trim();

    if (name && phone) {
        addContact(name, phone);
        el.nameInput.value = '';
        el.phoneInput.value = '';
        refreshList();
    }
});

el.btnStore.print.onclick = () => window.print(); 
el.btnStore.clear.onclick = () => {
    if(confirm("למחוק הכל?")) {
        clearAll();
        refreshList();
    }
}; 
el.btnStore.close.onclick = () => window.close();