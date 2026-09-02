// ============================================================
// Travio - Login Page JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    // Toggle between login and register
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const loginContainer = document.getElementById('loginContainer');
    const registerContainer = document.getElementById('registerContainer');

    if (showRegister) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            loginContainer.style.display = 'none';
            registerContainer.style.display = 'block';
        });
    }

    if (showLogin) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            loginContainer.style.display = 'block';
            registerContainer.style.display = 'none';
        });
    }

    // ----- Login Form -----
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail')?.value?.trim();
            const password = document.getElementById('loginPassword')?.value?.trim();

            if (!email || !password) {
                showToast('⚠️ Please fill in all fields', 'warning');
                return;
            }

            const users = getUsers();
            if (users[email] && users[email].password === password) {
                saveSession(email);
                updateNavbar();
                showToast(`✅ Welcome back, ${users[email].name || email.split('@')[0]}!`, 'success');
                setTimeout(() => window.location.href = 'index.html', 800);
            } else {
                showToast('❌ Invalid email or password', 'error');
            }
        });
    }

    // ----- Register Form -----
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName')?.value?.trim();
            const email = document.getElementById('registerEmail')?.value?.trim();
            const password = document.getElementById('registerPassword')?.value?.trim();

            if (!name || !email || !password) {
                showToast('⚠️ Please fill in all fields', 'warning');
                return;
            }
            if (password.length < 4) {
                showToast('⚠️ Password must be at least 4 characters', 'warning');
                return;
            }

            const users = getUsers();
            if (users[email]) {
                showToast('⚠️ Email already registered', 'error');
                return;
            }

            users[email] = { name, password };
            saveUsers(users);
            saveSession(email);
            updateNavbar();
            showToast(`🎉 Welcome, ${name}! Your account is ready.`, 'success');
            setTimeout(() => window.location.href = 'index.html', 800);
        });
    }
});