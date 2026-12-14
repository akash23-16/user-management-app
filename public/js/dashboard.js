
const userData = sessionStorage.getItem('user');

if (!userData) {
    window.location.href = '/login.html';
} else {
    const user = JSON.parse(userData);

    document.getElementById('welcomeMessage').textContent =
        `Hello, ${user.name}!`;
}

document.getElementById('logoutBtn').addEventListener('click', function() {
    sessionStorage.removeItem('user');

    window.location.href = '/login.html';
});
