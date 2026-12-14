
const form = document.querySelector('form');

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
        alert('Please enter email and password');
        return;
    }

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message);
            return;
        }

        // Save user details for dashboard display
        sessionStorage.setItem('user', JSON.stringify(result.user));

        alert('Login successful!');

        window.location.href = '/dashboard.html';

    } catch (error) {
        console.error(error);
        alert('Unable to connect to the server');
    }
});
