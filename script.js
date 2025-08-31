// ===========================
// Dark/Light Mode Toggle
// ===========================
const themeToggleBtn = document.getElementById('theme-toggle');
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// ===========================
// Counter Feature
// ===========================
let counter = 0;
const counterDisplay = document.getElementById('counter');
const incrementBtn = document.getElementById('increment-btn');

incrementBtn.addEventListener('click', () => {
    counter++;
    counterDisplay.textContent = counter;
});

// ===========================
// Collapsible FAQ Feature
// ===========================
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(button => {
    button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        answer.classList.toggle('visible');
    });
});

// ===========================
// Tabbed Interface Feature
// ===========================
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        tabButtons.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        // Hide all tab contents
        tabContents.forEach(tc => tc.classList.remove('active'));
        // Show selected tab content
        const selectedTab = document.getElementById(btn.dataset.tab);
        selectedTab.classList.add('active');
    });
});

// ===========================
// Custom Form Validation
// ===========================
const form = document.getElementById('signup-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const formSuccess = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent form from submitting

    // Reset previous messages
    nameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    formSuccess.textContent = '';

    let valid = true;

    // Name validation
    if(nameInput.value.trim() === '') {
        nameError.textContent = 'Name cannot be empty';
        valid = false;
    }

    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email';
        valid = false;
    }

    // Password validation
    if(passwordInput.value.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        valid = false;
    }

    // Success message
    if(valid) {
        formSuccess.textContent = 'Form submitted successfully!';
        form.reset();
    }
});

// ===========================
// Live Form Validation Feedback
// ===========================
nameInput.addEventListener('input', () => {
    nameError.textContent = nameInput.value.trim() === '' ? 'Name cannot be empty' : '';
});

emailInput.addEventListener('input', () => {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    emailError.textContent = emailPattern.test(emailInput.value.trim()) ? '' : 'Please enter a valid email';
});

passwordInput.addEventListener('input', () => {
    passwordError.textContent = passwordInput.value.length >= 6 ? '' : 'Password must be at least 6 characters';
});
