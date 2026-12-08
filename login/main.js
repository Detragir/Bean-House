// Show / hide password
document.querySelectorAll('.eye').forEach((btn) => {
    btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.innerHTML = show ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
        btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
});

const form = document.querySelector('form');
const isRegister = form.id === 'registrationForm';
const value = (id) => document.getElementById(id).value;

// Writes the error under the field and returns true if the field is valid
function check(id, ok, message) {
    document.getElementById(id + 'Error').textContent = ok ? '' : message;
    return ok;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = [
        check('email', /^\S+@\S+\.\S{2,}$/.test(value('email')), 'Enter a valid email.')
    ];

    if (isRegister) {
        results.push(
            check('username', /^[a-zA-Z0-9]{3,20}$/.test(value('username')), 'Use 3 to 20 letters or numbers.'),
            check('password', /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(value('password')), 'Use 8+ characters with a letter and a number.'),
            check('confirmPassword', value('confirmPassword') !== '' && value('confirmPassword') === value('password'), 'Passwords do not match.')
        );
    } else {
        results.push(check('password', value('password') !== '', 'Enter your password.'));
    }

    const note = document.getElementById('notification');
    const valid = results.every(Boolean);
    note.classList.toggle('d-none', !valid);

    if (valid) {
        note.textContent = isRegister
            ? 'Your details look good. (Demo: no account is saved.)'
            : 'Your details look good. (Demo: no real sign in.)';
        form.reset();
    }
});
