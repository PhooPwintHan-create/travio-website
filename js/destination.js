// ============================================================
// Travio - Destinations Page JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    const destinations = [
        { name: 'Bagan', country: 'Myanmar', description: 'Ancient city of thousands of temples', image: '🏯', category: 'cultural' },
        { name: 'Inle Lake', country: 'Myanmar', description: 'Floating gardens and leg-rowing fishermen', image: '🌿', category: 'nature' },
        { name: 'Golden Rock', country: 'Myanmar', description: 'Sacred pilgrimage site', image: '⛰️', category: 'adventure' },
        { name: 'Mandalay', country: 'Myanmar', description: 'Royal capital with rich history', image: '👑', category: 'city' },
        { name: 'Yangon', country: 'Myanmar', description: 'Modern city with colonial charm', image: '🏙️', category: 'city' },
        { name: 'Ngapali Beach', country: 'Myanmar', description: 'Pristine beach paradise', image: '🏖️', category: 'beach' },
        { name: 'Mount Popa', country: 'Myanmar', description: 'Volcanic peak with stunning views', image: '🌋', category: 'adventure' },
        { name: 'Mrauk U', country: 'Myanmar', description: 'Ancient Arakanese kingdom ruins', image: '🏛️', category: 'cultural' },
    ];

    const grid = document.getElementById('destinationsGrid');
    if (grid) {
        grid.innerHTML = destinations.map(dest => `
            <div class="destination-card">
                <div class="image">${dest.image}</div>
                <div class="body">
                    <h3>${dest.name}</h3>
                    <p><i class="fas fa-map-pin"></i> ${dest.country}</p>
                    <p>${dest.description}</p>
                    <span class="badge">${dest.category}</span>
                    <br><br>
                    <a href="packages.html?destination=${dest.name}" class="btn btn-primary btn-sm">View packages</a>
                </div>
            </div>
        `).join('');
    }
});