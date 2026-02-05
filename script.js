document.addEventListener('DOMContentLoaded', () => {
    // Form Validation for Registration
    const registerForm = document.querySelector('form[action="/register"]');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm_password').value;

            if (password !== confirmPassword) {
                e.preventDefault();
                alert('Passwords do not match! Please try again.');
            }
        });
    }

    // Simple interactive greeting based on time of day
    const authHeader = document.querySelector('.auth-header p');
    if (authHeader) {
        const hour = new Date().getHours();
        let greeting = 'Welcome';
        if (hour < 12) greeting = 'Good Morning';
        else if (hour < 18) greeting = 'Good Afternoon';
        else greeting = 'Good Evening';

        // Append greeting to existing text if it's the login page
        if (document.title.includes('Login')) {
            authHeader.textContent = `${greeting}, please login to your student portal`;
        }
    }
});
