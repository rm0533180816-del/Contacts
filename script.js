

const el = {
    form: document.querySelector('#contactForm'),
    phoneInput: document.querySelector('#userphone'),
    nameInput: document.querySelector('#username'),
    listContainer: document.querySelector('#contacts') // [cite: 16]
};

el.phoneInput.addEventListener('keydown', (event) => {
    const allow = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '-'];
    if (!allow.includes(event.key)) {
        event.preventDefault();
    }

});

el.form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = el.nameInput.value;
    const phone = el.phoneInput.value;
    if (name !== '' && phone !== '') {
        console.log("Adding:", name, phone); 

        el.nameInput.value = '';
        el.phoneInput.value = '';
    }
});