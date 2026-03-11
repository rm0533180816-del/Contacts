const el = {
    form: document.querySelector('#contactForm'),
    phoneInput: document.querySelector('#userphone'),
    nameInput: document.querySelector('#username'),
    listContainer: document.querySelector('#contacts') // [cite: 16]
};

// בדיקת תקינות לטלפון תוך כדי הקלדה [cite: 12]
el.phoneInput.addEventListener('keydown', (event) => {
    const allow = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '-'];
    // הוספת מקשי בקרה כדי לאפשר מחיקה וניווט
    const controlKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab', 'Delete'];

    if (!allow.includes(event.key) && !controlKeys.includes(event.key)) {
        event.preventDefault(); // ביטול האירוע אם התו אינו חוקי [cite: 12, 13]
    }
});

el.form.addEventListener('submit', (event) => {
    event.preventDefault(); 
    const name = el.nameInput.value.trim(); // שימוש ב-trim לוודא שהקלט לא רק רווחים [cite: 14]
    const phone = el.phoneInput.value.trim();

    if (name !== '' && phone !== '') { // הוספה רק אם השם והטלפון אינם ריקים [cite: 14]
        console.log("Adding:", name, phone); 

        // לאחר מכן רוקני את האינפוטים [cite: 15]
        el.nameInput.value = '';
        el.phoneInput.value = '';
    }
});