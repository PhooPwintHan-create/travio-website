// ============================================================
// Travio - Main JavaScript (Shared)
// ============================================================

// ----- TOAST SYSTEM -----
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const existing = container.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ----- AUTH SYSTEM -----
const USERS_KEY = 'Travio_users';
const SESSION_KEY = 'Travio_session';

function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; } 
    catch { return {}; }
}

function saveUsers(users) { 
    localStorage.setItem(USERS_KEY, JSON.stringify(users)); 
}

function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)) || null; } 
    catch { return null; }
}

function saveSession(email) { 
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email, loggedIn: true })); 
}

function clearSession() { 
    localStorage.removeItem(SESSION_KEY); 
}

function isLoggedIn() {
    return getSession() !== null;
}

function getCurrentUser() {
    const session = getSession();
    if (!session) return null;
    const users = getUsers();
    return users[session.email] || null;
}

// ----- NAVBAR UPDATE -----
function updateNavbar() {
    const navActions = document.getElementById('navActions');
    if (!navActions) return;

    const session = getSession();
    if (session && session.email) {
        const users = getUsers();
        const name = users[session.email]?.name || session.email.split('@')[0];
        navActions.innerHTML = `
            <span class="user-badge">
                <i class="fas fa-user-circle"></i> ${name}
            </span>
            <button class="btn btn-outline btn-sm" id="logoutBtn">
                <i class="fas fa-sign-out-alt"></i> Logout
            </button>
        `;
        document.getElementById('logoutBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            clearSession();
            updateNavbar();
            showToast('👋 Logged out successfully', 'info');
            if (window.location.pathname.includes('booking.html') || 
                window.location.pathname.includes('payment.html') ||
                window.location.pathname.includes('ticket.html')) {
                setTimeout(() => window.location.href = 'index.html', 500);
            }
        });
    } else {
        navActions.innerHTML = `
            <a href="login.html" class="btn btn-outline btn-sm">Log in</a>
            <a href="booking.html" class="btn btn-primary btn-sm">Book now</a>
        `;
    }
}

// ----- PACKAGE DATA -----
const packages = [
    { id: 1, name: 'Yangon City', location: 'Yangon, Myanmar', price: 400000, image: 'https://images.unsplash.com/photo-1528305741302-839a4d76c780?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'cultural' },
    { id: 2, name: 'Golden Rock', location: 'Mon, Myanmar', price: 450000, image: 'https://cdn.pandaw.com//images/riverstops/golden-rock.jpg', category: 'adventure' },
    { id: 3, name: 'Mandalay City', location: 'Mandalay, Myanmar', price: 400000, image: 'https://images.unsplash.com/photo-1632096923459-2a84aa4adc59?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'city' },
    { id: 4, name: 'Inle Lake', location: 'Shan, Myanmar', price: 500000, image: 'https://media.istockphoto.com/id/536514344/photo/vibrant-color-of-inle-lake.jpg?s=2048x2048&w=is&k=20&c=EX3P5_6D0lbG2fP34A3XjQeRQL8LHlnYTTOdhYn3P7w=', category: 'nature' },
    { id: 5, name: 'Bagan Temples', location: 'Bagan, Myanmar', price: 350000, image: 'https://cdn.theatlantic.com/thumbor/zuWsAUTEnFk6BaisQu2CzcWKT_E=/900x599/media/img/photo/2019/07/bagan/b01_127437272/original.jpg', category: 'cultural' },
    { id: 6, name: 'Mandalay Royal', location: 'Mandalay, Myanmar', price: 300000, image: 'https://d122axpxm39woi.cloudfront.net/images/destinations/origin/5cf4979832089.png', category: 'city' },
    { id: 7, name: 'Ngapali Beach', location: 'Rakhine, Myanmar', price: 430000, image: 'https://media.istockphoto.com/id/1094671410/photo/ngapali-beach-rakhine-state-myanmar.jpg?s=2048x2048&w=is&k=20&c=AyMbAaumTNjL0LMnYRp2d-OJ1UliIxad1SgfgiP1IJU=', category: 'beach' },
    { id: 8, name: 'Mount Popa', location: 'Bagan, Myanmar', price: 270000, image: 'https://www.atlasandboots.com/wp-content/uploads/2017/05/Mount-Popa-Taung-Kalat-1.jpg', category: 'adventure' },
];

// ----- CATEGORY COUNTS -----
function updateCategoryCounts() {
    const cards = document.querySelectorAll('.category-card');
    if (!cards.length) return;

    const counts = {};
    packages.forEach(pkg => {
        counts[pkg.category] = (counts[pkg.category] || 0) + 1;
    });

    cards.forEach(card => {
        const category = card.dataset.category;
        const count = counts[category] || 0;
        const label = card.querySelector('.tour-count');
        if (label) {
            label.textContent = `${count} tour${count === 1 ? '' : 's'}`;
        }
    });
}

// ----- RENDER PACKAGES -----
function renderPackages(containerId = 'packageGrid', filter = 'all') {
    const grid = document.getElementById(containerId);
    if (!grid) return;

    let filtered = packages;
    if (filter !== 'all') {
        filtered = packages.filter(p => p.category === filter);
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:2rem; color:#64748b;">No packages found for this category.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(pkg => `
        <div class="package-card" data-id="${pkg.id}">
            <div class="image">
                <img src="${pkg.image}" alt="${pkg.name}" loading="lazy">
            </div>
            <div class="body">
                <h3>${pkg.name}</h3>
                <p class="location"><i class="fas fa-map-pin"></i> ${pkg.location}</p>
                <p class="price">MMK ${pkg.price} <small>/ person</small></p>
                <div class="footer">
                    <span class="badge">${pkg.category}</span>
                    <a href="booking.html?package=${pkg.id}" class="btn btn-primary btn-sm">Book now</a>
                </div>
            </div>
        </div>
    `).join('');
}

// ----- CATEGORY FILTERS -----
function setupCategoryFilters() {
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category || 'all';
            renderPackages('packageGrid', category);
            showToast(`📍 Showing: ${this.querySelector('h4')?.textContent || 'All'}`, 'info');
            
            const grid = document.getElementById('packageGrid');
            if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

// ----- SEARCH WIDGET -----
function setupSearchWidget() {
    const form = document.getElementById('searchForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const location = document.getElementById('searchLocation')?.value || 'Myanmar';
        const travelers = document.getElementById('searchTravelers')?.value || '2';
        showToast(`🔍 Searching: ${location} · ${travelers} traveler(s)`, 'info');
        window.location.href = `booking.html?location=${encodeURIComponent(location)}&travelers=${travelers}`;
    });
}

// ----- INITIALIZE -----
document.addEventListener('DOMContentLoaded', function() {
    updateNavbar();
    updateCategoryCounts();

    if (document.getElementById('packageGrid')) {
        renderPackages('packageGrid', 'all');
        setupCategoryFilters();
    }

    setupSearchWidget();

    if (isLoggedIn()) {
        const user = getCurrentUser();
        showToast(`🌿 Welcome back, ${user?.name || 'Traveler'}!`, 'success');
    }
});

// ----- EXPOSE GLOBALLY -----
window.Travio = {
    showToast,
    isLoggedIn,
    getCurrentUser,
    updateNavbar,
    packages,
    renderPackages
};