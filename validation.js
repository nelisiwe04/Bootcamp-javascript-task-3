const usernameInput  = document.getElementById('username');
const emailInput     = document.getElementById('email');
const passwordInput  = document.getElementById('password');
const termsInput     = document.getElementById('terms');

const usernameError  = document.getElementById('usernameError');
const emailError     = document.getElementById('emailError');
const passwordError  = document.getElementById('passwordError');
const termsError     = document.getElementById('termsError');
const successBox     = document.getElementById('successBox');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(input, errorSpan, message) {
    input.classList.remove('success');
    input.classList.add('error');
    errorSpan.textContent = message;
}
function setSuccess(input, errorSpan) {
    input.classList.remove('error');
    input.classList.add('success');
    errorSpan.textContent = '';
}

function validateForm(event) {

    if (event) event.preventDefault();

    const username = usernameInput.value.trim();
    const email    = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const terms    = termsInput.checked;

    let isValid = true;

    if (username === '') {
        setError(usernameInput, usernameError, 'Username is required.');
        isValid = false;
    } else {
        setSuccess(usernameInput, usernameError);
    }

    if (email === '') {
        setError(emailInput, emailError, 'Email is required.');
        isValid = false;
    } else if (!emailPattern.test(email)) {
        setError(emailInput, emailError, 'Please enter a valid email address.');
        isValid = false;
    } else {
        setSuccess(emailInput, emailError);
    }

    if (password === '') {
        setError(passwordInput, passwordError, 'Password is required.');
        isValid = false;
    } else if (password.length < 8) {
        setError(passwordInput, passwordError, 'Password must be at least 8 characters.');
        isValid = false;
    } else {
        setSuccess(passwordInput, passwordError);
    }

    if (!terms) {
        termsError.textContent = 'You must agree to the Terms and Conditions.';
        isValid = false;
    } else {
        termsError.textContent = '';
    }

    if (isValid) {
        successBox.style.display = 'block';
        console.log('Form submitted successfully!');
        console.log('Username:', username);
        console.log('Email:', email);
    }
}