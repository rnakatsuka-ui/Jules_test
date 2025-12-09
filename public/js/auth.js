document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Check if on a protected page
    if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
        checkAuthentication();
        setupLogout();
    }
});

async function handleLogin(event) {
    event.preventDefault();
    const username = event.target.username.value;
    const password = event.target.password.value;
    const errorMessage = document.getElementById('error-message');

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });

        if (response.ok) {
            const { user } = await response.json();
            sessionStorage.setItem('user', JSON.stringify(user));
            window.location.href = '/summary.html';
        } else {
            errorMessage.textContent = 'ログイン名またはパスワードが無効です。';
        }
    } catch (error) {
        errorMessage.textContent = 'サーバーへの接続中にエラーが発生しました。';
    }
}

function checkAuthentication() {
    const user = sessionStorage.getItem('user');
    if (!user) {
        window.location.href = '/index.html';
    }
}

function setupLogout() {
    const logoutButton = document.getElementById('logout-btn');
    if (logoutButton) {
        logoutButton.addEventListener('click', async () => {
            await fetch('/api/auth/logout', { method: 'POST' });
            sessionStorage.removeItem('user');
            window.location.href = '/index.html';
        });
    }
}

function getUser() {
    return JSON.parse(sessionStorage.getItem('user'));
}
